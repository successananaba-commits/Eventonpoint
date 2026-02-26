'use client';

import React, { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { useRouter } from 'next/navigation';

interface Conversation {
  _id: string;
  eventId: string;
  participants: string[];
  participantNames: string[];
  title: string;
  type: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount?: number;
}

export default function ChatPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [showNewConversation, setShowNewConversation] = useState(false);
  const { authState } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!authState.isAuthenticated) {
      router.push('/auth/login');
      return;
    }
    fetchConversations();
  }, [authState.isAuthenticated]);

  const fetchConversations = async () => {
    try {
      setLoading(true);
      const response = await api.get('/messages/conversations');
      setConversations(response.data.data);
    } catch (error) {
      console.error('Failed to fetch conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Conversations</h1>
        <button
          onClick={() => setShowNewConversation(!showNewConversation)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          {showNewConversation ? '× Close' : '+ New Chat'}
        </button>
      </div>

      {/* New Conversation Form */}
      {showNewConversation && (
        <div className="bg-white rounded-lg shadow p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Start New Conversation</h2>
          <NewConversationForm
            onSuccess={() => {
              setShowNewConversation(false);
              fetchConversations();
            }}
          />
        </div>
      )}

      {/* Conversations List */}
      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading conversations...</p>
        </div>
      ) : conversations.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <p className="text-gray-600 mb-4">No conversations yet</p>
          <button
            onClick={() => setShowNewConversation(true)}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Start a conversation →
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {conversations.map((conversation) => (
            <div
              key={conversation._id}
              onClick={() => router.push(`/chat/${conversation._id}`)}
              className="bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer p-4"
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{conversation.title}</h3>
                  <p className="text-sm text-gray-500">
                    {conversation.participantNames.join(', ')}
                  </p>
                </div>
                {conversation.unreadCount && conversation.unreadCount > 0 && (
                  <span className="bg-red-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    {conversation.unreadCount}
                  </span>
                )}
              </div>
              <p className="text-gray-600 text-sm line-clamp-1">{conversation.lastMessage}</p>
              <p className="text-xs text-gray-400 mt-1">
                {new Date(conversation.lastMessageTime).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function NewConversationForm({ onSuccess }: { onSuccess: () => void }) {
  const [events, setEvents] = useState<any[]>([]);
  const [selectedEvent, setSelectedEvent] = useState('');
  const [participantType, setParticipantType] = useState('vendor');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await api.get('/events');
      setEvents(response.data.data);
    } catch (error) {
      console.error('Failed to fetch events:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      await api.post('/messages/conversations', {
        eventId: selectedEvent,
        participants: [],
        type: `user-${participantType}`,
      });
      onSuccess();
    } catch (error) {
      console.error('Failed to create conversation:', error);
      alert('Failed to create conversation');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Select Event</label>
        <select
          value={selectedEvent}
          onChange={(e) => setSelectedEvent(e.target.value)}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Choose an event...</option>
          {events.map((event) => (
            <option key={event._id} value={event._id}>
              {event.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Chat With</label>
        <select
          value={participantType}
          onChange={(e) => setParticipantType(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="planner">Planner</option>
          <option value="vendor">Vendor</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading || !selectedEvent}
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 font-semibold"
      >
        {loading ? 'Creating...' : 'Start Conversation'}
      </button>
    </form>
  );
}
