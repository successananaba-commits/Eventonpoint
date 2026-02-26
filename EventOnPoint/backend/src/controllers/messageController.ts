import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { MessageModel } from '../models/Message';
import { ConversationModel } from '../models/Conversation';
import { successResponse, ApiError } from '../utils/response';

export const sendMessage = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { eventId, conversationId, content, attachments } = req.body;
    const senderId = req.userId;

    const message = new MessageModel({
      eventId,
      conversationId,
      senderId,
      content,
      attachments,
      isRead: false,
    });

    await message.save();

    // Update conversation
    await ConversationModel.findByIdAndUpdate(conversationId, {
      lastMessage: content,
      lastMessageTime: new Date(),
    });

    res.status(201).json(
      successResponse(message.toObject(), 'Message sent successfully')
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error sending message',
    });
  }
};

export const getMessages = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { conversationId, skip = 0, limit = 50 } = req.query;

    const messages = await MessageModel.find({ conversationId })
      .skip(Number(skip))
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    res.json(
      successResponse(
        messages.reverse().map(m => m.toObject()),
        'Messages retrieved successfully'
      )
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving messages',
    });
  }
};

export const createConversation = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { eventId, participants, title, type } = req.body;
    const userId = req.userId;

    const conversation = new ConversationModel({
      eventId,
      participants: [userId, ...participants],
      title,
      type,
    });

    await conversation.save();

    res.status(201).json(
      successResponse(conversation.toObject(), 'Conversation created successfully')
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating conversation',
    });
  }
};

export const getConversations = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { eventId } = req.query;
    const userId = req.userId;

    const query: any = { participants: userId };
    if (eventId) query.eventId = eventId;

    const conversations = await ConversationModel.find(query)
      .sort({ lastMessageTime: -1 });

    res.json(
      successResponse(conversations.map(c => c.toObject()), 'Conversations retrieved successfully')
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving conversations',
    });
  }
};

export const markAsRead = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { conversationId } = req.body;
    const userId = req.userId;

    await MessageModel.updateMany(
      { conversationId, senderId: { $ne: userId } },
      { isRead: true, $addToSet: { readBy: userId } }
    );

    await ConversationModel.findByIdAndUpdate(
      conversationId,
      { $set: { 'unreadCount.' + userId: 0 } }
    );

    res.json(
      successResponse(null, 'Messages marked as read')
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error marking messages as read',
    });
  }
};
