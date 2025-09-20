import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface CalendarEvent {
  id: number;
  title: string;
  type: string;
  start: Date;
  end: Date;
  description: string;
  location?: string;
  attendees: number;
  organizer?: string;
  status: string;
}

interface EventsContextType {
  events: CalendarEvent[];
  addEvent: (event: Omit<CalendarEvent, 'id'>) => void;
  updateEvent: (id: number, event: Partial<CalendarEvent>) => void;
  deleteEvent: (id: number) => void;
  getUpcomingEvents: (limit?: number) => CalendarEvent[];
}

const EventsContext = createContext<EventsContextType | undefined>(undefined);

export const useEvents = () => {
  const context = useContext(EventsContext);
  if (!context) {
    throw new Error('useEvents must be used within an EventsProvider');
  }
  return context;
};

interface EventsProviderProps {
  children: ReactNode;
}

export const EventsProvider: React.FC<EventsProviderProps> = ({ children }) => {
  const [events, setEvents] = useState<CalendarEvent[]>([
    {
      id: 1,
      title: "Project Alpha Kickoff",
      type: "meeting",
      start: new Date(), // Today
      end: new Date(Date.now() + 60 * 60 * 1000), // Today + 1 hour
      description: "Kickoff meeting for Project Alpha with the core team.",
      location: "Conference Room 1",
      attendees: 8,
      organizer: "John Doe",
      status: "confirmed"
    },
    {
      id: 2,
      title: "HR Policy Review",
      type: "review",
      start: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
      end: new Date(Date.now() + 24 * 60 * 60 * 1000 + 90 * 60 * 1000), // Tomorrow + 1.5 hours
      description: "Review of the updated HR policies with department heads.",
      location: "Virtual (Zoom)",
      attendees: 5,
      organizer: "Jane Smith",
      status: "confirmed"
    },
    {
      id: 3,
      title: "Company Holiday",
      type: "holiday",
      start: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
      end: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000 + 24 * 60 * 60 * 1000), // 3 days from now + 1 day
      description: "Company-wide holiday for Independence Day.",
      attendees: 0,
      status: "confirmed"
    },
    {
      id: 4,
      title: "Client Demo - New Feature",
      type: "client",
      start: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
      end: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000), // 5 days from now + 1 hour
      description: "Demonstration of the new feature to our key client.",
      location: "Client Office",
      attendees: 3,
      organizer: "Alice Brown",
      status: "tentative"
    },
    {
      id: 5,
      title: "Team Building Workshop",
      type: "event",
      start: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
      end: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000), // 7 days from now + 4 hours
      description: "Annual team building workshop for all employees.",
      location: "Central Park",
      attendees: 50,
      organizer: "HR Department",
      status: "confirmed"
    }
  ]);

  const addEvent = (eventData: Omit<CalendarEvent, 'id'>) => {
    console.log('EventsContext - Adding event:', eventData);
    const newEvent: CalendarEvent = {
      id: Date.now(),
      ...eventData
    };
    console.log('EventsContext - New event created:', newEvent);
    setEvents(prev => {
      const updatedEvents = [...prev, newEvent];
      console.log('EventsContext - Updated events array:', updatedEvents);
      return updatedEvents;
    });
  };

  const updateEvent = (id: number, eventData: Partial<CalendarEvent>) => {
    setEvents(prev => prev.map(event => 
      event.id === id ? { ...event, ...eventData } : event
    ));
  };

  const deleteEvent = (id: number) => {
    setEvents(prev => prev.filter(event => event.id !== id));
  };

  const getUpcomingEvents = (limit: number = 5) => {
    const now = new Date();
    return events
      .filter(event => event.start >= now)
      .sort((a, b) => a.start.getTime() - b.start.getTime())
      .slice(0, limit);
  };

  const value: EventsContextType = {
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    getUpcomingEvents
  };

  return (
    <EventsContext.Provider value={value}>
      {children}
    </EventsContext.Provider>
  );
};
