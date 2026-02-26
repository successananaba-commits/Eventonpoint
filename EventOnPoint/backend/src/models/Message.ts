import mongoose from 'mongoose';
import { Message } from '../../shared/types';

interface IMessage extends Omit<Message, 'id'> {
  _id: string;
}

const messageSchema = new mongoose.Schema<IMessage>(
  {
    eventId: {
      type: String,
      required: true,
      index: true,
    },
    conversationId: {
      type: String,
      required: true,
      index: true,
    },
    senderId: {
      type: String,
      required: true,
    },
    senderName: String,
    senderRole: String,
    content: {
      type: String,
      required: true,
    },
    attachments: [
      {
        type: String,
        name: String,
      },
    ],
    readBy: [String],
    isRead: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export const MessageModel = mongoose.model<IMessage>('Message', messageSchema);
