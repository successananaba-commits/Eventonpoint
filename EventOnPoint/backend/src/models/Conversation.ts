import mongoose from 'mongoose';
import { Conversation } from '../../shared/types';

interface IConversation extends Omit<Conversation, 'id'> {
  _id: string;
}

const conversationSchema = new mongoose.Schema<IConversation>(
  {
    eventId: {
      type: String,
      required: true,
      index: true,
    },
    participants: {
      type: [String],
      required: true,
    },
    participantNames: [String],
    title: String,
    type: {
      type: String,
      enum: ['user-planner', 'user-vendor', 'user-vendor-planner', 'group'],
      default: 'group',
    },
    lastMessage: String,
    lastMessageTime: Date,
    unreadCount: {
      type: Map,
      of: Number,
      default: {},
    },
    archivedBy: [String],
  },
  {
    timestamps: true,
  }
);

export const ConversationModel = mongoose.model<IConversation>('Conversation', conversationSchema);
