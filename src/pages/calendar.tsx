import React, { useState, useEffect, useRef } from "react";
import { 
  Card, 
  CardBody, 
  CardHeader,
  CardFooter,
  Button,
  Input,
  Textarea,
  Select,
  SelectItem,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Chip,
  Badge,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Divider,
  Avatar
} from "@heroui/react";
import { Icon } from "@iconify/react";
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import moment from 'moment';
import { useEvents, CalendarEvent } from '../contexts/EventsContext';
import '../styles/fullcalendar.css';

// Event types and their configurations
const eventTypes = [
  { key: 'meeting', label: 'Meeting', color: '#0070F3', icon: 'lucide:users' },
  { key: 'planning', label: 'Planning', color: '#00C49F', icon: 'lucide:calendar' },
  { key: 'client', label: 'Client Review', color: '#F5A524', icon: 'lucide:user-check' },
  { key: 'event', label: 'Event', color: '#F31260', icon: 'lucide:calendar' },
  { key: 'review', label: 'Review', color: '#8884D8', icon: 'lucide:clipboard-check' },
  { key: 'deadline', label: 'Deadline', color: '#FF6B6B', icon: 'lucide:alert-circle' },
  { key: 'training', label: 'Training', color: '#8B5CF6', icon: 'lucide:graduation-cap' },
  { key: 'holiday', label: 'Holiday', color: '#17C964', icon: 'lucide:sun' },
];

export default function CalendarPage() {
  const { events, addEvent, updateEvent, deleteEvent, getUpcomingEvents } = useEvents();
  const calendarRef = useRef<FullCalendar>(null);
  
  // Debug logging
  console.log('CalendarPage - Events loaded:', events);
  console.log('CalendarPage - Events count:', events.length);

  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [isAddEventModalOpen, setIsAddEventModalOpen] = useState(false);
  const [isEditEventModalOpen, setIsEditEventModalOpen] = useState(false);
  const [calendarView, setCalendarView] = useState("dayGridMonth");

  // Track events changes
  useEffect(() => {
    console.log('CalendarPage - Events changed:', events);
    console.log('CalendarPage - Events count changed to:', events.length);
  }, [events]);

  // Track calendar view changes
  useEffect(() => {
    console.log('CalendarPage - View changed to:', calendarView);
    if (calendarRef.current) {
      const calendarApi = calendarRef.current.getApi();
      calendarApi.changeView(calendarView);
      console.log('CalendarPage - View updated, events count:', calendarApi.getEvents().length);
    }
  }, [calendarView]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  
  // Form state for new/edit event
  const [eventForm, setEventForm] = useState({
    title: "",
    type: "meeting",
    start: new Date(),
    end: new Date(),
    description: "",
    location: "",
    attendees: 1,
    organizer: "",
    status: "confirmed"
  });

  // Filter events based on search and type
  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.organizer?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === "all" || event.type === filterType;
    return matchesSearch && matchesType;
  });

  // Debug logging
  console.log('CalendarPage - All events:', events);
  console.log('CalendarPage - Filtered events:', filteredEvents);
  console.log('CalendarPage - Search query:', searchQuery);
  console.log('CalendarPage - Filter type:', filterType);

  // Handle event selection
  const handleEventSelect = (selectInfo: any) => {
    const event = selectInfo.event;
    const calendarEvent: CalendarEvent = {
      id: parseInt(event.id),
      title: event.title,
      type: event.extendedProps.type || 'meeting',
      start: event.start,
      end: event.end,
      description: event.extendedProps.description || '',
      location: event.extendedProps.location || '',
      attendees: event.extendedProps.attendees || 1,
      organizer: event.extendedProps.organizer || '',
      status: event.extendedProps.status || 'confirmed'
    };
    setSelectedEvent(calendarEvent);
    setIsEventModalOpen(true);
  };

  // Handle slot selection for new event
  const handleSelectSlot = (slotInfo: any) => {
    if (slotInfo && slotInfo.start && slotInfo.end) {
      setEventForm({
        title: "",
        type: "meeting",
        start: slotInfo.start,
        end: slotInfo.end,
        description: "",
        location: "",
        attendees: 1,
        organizer: "",
        status: "confirmed"
      });
      setIsAddEventModalOpen(true);
    }
  };

  // Handle view change
  const handleViewChange = (view: string) => {
    console.log('Changing view to:', view);
    setCalendarView(view);
    if (calendarRef.current) {
      const calendarApi = calendarRef.current.getApi();
      calendarApi.changeView(view);
      console.log('View changed, events count:', calendarApi.getEvents().length);
    }
  };

  // Handle export calendar
  const handleExportCalendar = () => {
    const csvContent = [
      ['Title', 'Type', 'Start Date', 'End Date', 'Location', 'Organizer', 'Attendees', 'Status', 'Description'],
      ...filteredEvents.map(event => [
        event.title,
        event.type,
        moment(event.start).format('YYYY-MM-DD HH:mm'),
        moment(event.end).format('YYYY-MM-DD HH:mm'),
        event.location || '',
        event.organizer || '',
        event.attendees.toString(),
        event.status,
        event.description.replace(/\n/g, ' ').substring(0, 100) + '...'
      ])
    ].map(row => row.map(field => `"${field}"`).join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `calendar_events_${moment().format('YYYY-MM-DD')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Handle adding new event
  const handleAddEvent = () => {
    console.log('handleAddEvent called with:', eventForm);
    
    if (!eventForm.title || !eventForm.start || !eventForm.end) {
      console.log('Validation failed - missing required fields');
      return; // Don't add event if required fields are missing
    }
    
    try {
      const eventData = {
        title: eventForm.title,
        type: eventForm.type,
        start: new Date(eventForm.start),
        end: new Date(eventForm.end),
        description: eventForm.description,
        location: eventForm.location,
        attendees: eventForm.attendees,
        organizer: eventForm.organizer,
        status: eventForm.status
      };
      
      console.log('Event data to be added:', eventData);
      console.log('Start date:', eventData.start);
      console.log('End date:', eventData.end);
      
      addEvent(eventData);
      console.log('Event added successfully');
      setIsAddEventModalOpen(false);
      resetEventForm();
    } catch (error) {
      console.error('Error adding event:', error);
    }
  };

  // Handle editing event
  const handleEditEvent = () => {
    if (!selectedEvent) return;
    
    updateEvent(selectedEvent.id, {
      title: eventForm.title,
      type: eventForm.type,
      start: new Date(eventForm.start),
      end: new Date(eventForm.end),
      description: eventForm.description,
      location: eventForm.location,
      attendees: eventForm.attendees,
      organizer: eventForm.organizer,
      status: eventForm.status
    });
    setIsEditEventModalOpen(false);
    setIsEventModalOpen(false);
    resetEventForm();
  };

  // Handle deleting event
  const handleDeleteEvent = () => {
    if (!selectedEvent) return;
    
    deleteEvent(selectedEvent.id);
    setIsEventModalOpen(false);
    setSelectedEvent(null);
  };

  // Reset form
  const resetEventForm = () => {
    setEventForm({
      title: "",
      type: "meeting",
      start: new Date(),
      end: new Date(),
      description: "",
      location: "",
      attendees: 1,
      organizer: "",
      status: "confirmed"
    });
  };

  // Open edit modal
  const openEditModal = () => {
    if (!selectedEvent) return;
    setEventForm({
      title: selectedEvent.title,
      type: selectedEvent.type,
      start: selectedEvent.start,
      end: selectedEvent.end,
      description: selectedEvent.description,
      location: selectedEvent.location || "",
      attendees: selectedEvent.attendees,
      organizer: selectedEvent.organizer || "",
      status: selectedEvent.status
    });
    setIsEditEventModalOpen(true);
    setIsEventModalOpen(false);
  };

  // Get event type configuration
  const getEventTypeConfig = (type: string) => {
    return eventTypes.find(t => t.key === type) || eventTypes[0];
  };

  // Convert events to FullCalendar format
  const fullCalendarEvents = filteredEvents.map((event, index) => {
    const typeConfig = getEventTypeConfig(event.type);
    console.log('Converting event:', event.title, 'Start:', event.start, 'End:', event.end);
    
    // Add small time offset to prevent exact overlaps
    const startDate = new Date(event.start);
    const endDate = new Date(event.end);
    
    // Add 1-5 minutes offset based on event index to prevent exact overlaps
    const offsetMinutes = (index % 5) * 1;
    startDate.setMinutes(startDate.getMinutes() + offsetMinutes);
    endDate.setMinutes(endDate.getMinutes() + offsetMinutes);
    
    return {
      id: event.id.toString(),
      title: event.title,
      start: startDate.toISOString(),
      end: endDate.toISOString(),
      backgroundColor: typeConfig.color,
      borderColor: typeConfig.color,
      textColor: 'white',
      allDay: false,
      extendedProps: {
        type: event.type,
        description: event.description,
        location: event.location,
        attendees: event.attendees,
        organizer: event.organizer,
        status: event.status
      }
    };
  });

  console.log('FullCalendar events:', fullCalendarEvents);

  // Upcoming events for sidebar
  const upcomingEvents = getUpcomingEvents(5);

  // Event counts by type for sidebar legend
  const eventCountsByType = eventTypes.map(type => ({
    ...type,
    count: events.filter(event => event.type === type.key).length
  }));

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Calendar</h1>
          <p className="text-default-500 mt-2">Manage your events, meetings, and schedules</p>
        </div>
        <div className="flex gap-2">
          <Button 
            color="primary" 
            startContent={<Icon icon="lucide:plus" />}
            onPress={() => setIsAddEventModalOpen(true)}
          >
            New Event
          </Button>
          <Button 
            color="secondary" 
            startContent={<Icon icon="lucide:test-tube" />}
            onPress={() => {
              console.log('Test button clicked - adding test event');
              addEvent({
                title: "Test Event",
                type: "meeting",
                start: new Date(),
                end: new Date(Date.now() + 60 * 60 * 1000),
                description: "This is a test event",
                location: "Test Location",
                attendees: 1,
                organizer: "Test Organizer",
                status: "confirmed"
              });
            }}
          >
            Test Add
          </Button>
          <Button 
            variant="flat" 
            startContent={<Icon icon="lucide:download" />}
            onPress={handleExportCalendar}
          >
            Export
          </Button>
        </div>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardBody className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
                <Input
                  placeholder="Search events..."
                  value={searchQuery}
                  onValueChange={setSearchQuery}
                  startContent={<Icon icon="lucide:search" />}
                  variant="bordered"
                  aria-label="Search events input"
                />
            </div>
            <Select
              placeholder="Filter by type"
              selectedKeys={[filterType]}
              onSelectionChange={(keys) => setFilterType(Array.from(keys)[0] as string)}
              className="w-48"
              variant="bordered"
              aria-label="Filter events by type"
            >
              <SelectItem key="all">All Types</SelectItem>
              <SelectItem key="meeting">Meeting</SelectItem>
              <SelectItem key="planning">Planning</SelectItem>
              <SelectItem key="client">Client Review</SelectItem>
              <SelectItem key="event">Event</SelectItem>
              <SelectItem key="review">Review</SelectItem>
              <SelectItem key="deadline">Deadline</SelectItem>
              <SelectItem key="training">Training</SelectItem>
              <SelectItem key="holiday">Holiday</SelectItem>
            </Select>
          </div>
        </CardBody>
      </Card>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Calendar View */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader className="flex items-center justify-between px-6 pt-6 pb-2">
              <div>
                <h4 className="font-bold text-large text-foreground">Calendar View</h4>
                <p className="text-xs text-default-500 mt-1">{filteredEvents.length} events scheduled</p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant={calendarView === "dayGridMonth" ? "solid" : "flat"}
                  color={calendarView === "dayGridMonth" ? "primary" : "default"}
                  onPress={() => handleViewChange("dayGridMonth")}
                >
                  Month
                </Button>
                <Button
                  size="sm"
                  variant={calendarView === "timeGridWeek" ? "solid" : "flat"}
                  color={calendarView === "timeGridWeek" ? "primary" : "default"}
                  onPress={() => handleViewChange("timeGridWeek")}
                >
                  Week
                </Button>
                <Button
                  size="sm"
                  variant={calendarView === "timeGridDay" ? "solid" : "flat"}
                  color={calendarView === "timeGridDay" ? "primary" : "default"}
                  onPress={() => handleViewChange("timeGridDay")}
                >
                  Day
                </Button>
              </div>
            </CardHeader>
            <CardBody className="px-6 pb-6">
              <div className="h-[600px]">
                <FullCalendar
                  key={`calendar-${fullCalendarEvents.length}-${calendarView}`}
                  ref={calendarRef}
                  plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                  initialView={calendarView}
                  headerToolbar={{
                    left: 'prev,next today',
                    center: 'title',
                    right: ''
                  }}
                  events={fullCalendarEvents}
                  eventClick={handleEventSelect}
                  selectable={true}
                  selectMirror={true}
                  select={handleSelectSlot}
                  height="100%"
                  eventDisplay="block"
                  dayMaxEvents={false}
                  moreLinkClick="popover"
                  eventTextColor="white"
                  eventBorderColor="transparent"
                  eventBackgroundColor="var(--heroui-primary)"
                  eventClassNames="fc-event-custom"
                  nowIndicator={true}
                  slotMinTime="06:00:00"
                  slotMaxTime="22:00:00"
                  slotDuration="01:00:00"
                  slotLabelInterval="01:00:00"
                  eventTimeFormat={{
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true
                  }}
                  dayHeaderFormat={{
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric'
                  }}
                  eventOverlap={false}
                  eventConstraint={{
                    start: '06:00',
                    end: '22:00'
                  }}
                  eventResizableFromStart={true}
                  eventDurationEditable={true}
                  eventStartEditable={true}
                />
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Event Types Legend */}
          <Card>
            <CardHeader>
              <h4 className="font-bold text-large">Event Types</h4>
            </CardHeader>
            <CardBody>
              <div className="space-y-3">
                {eventCountsByType.map((type) => (
                  <div key={type.key} className="flex items-center justify-between py-1">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: type.color }}></div>
                      <span className="text-sm text-default-600">{type.label}</span>
                    </div>
                    <Badge color="default" variant="flat" size="sm" className="min-w-[24px] text-center">
                      {type.count}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          {/* Upcoming Events */}
          <Card>
            <CardHeader>
              <h4 className="font-bold text-large">Upcoming Events</h4>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                {upcomingEvents.length > 0 ? (
                  upcomingEvents.map((event) => (
                    <div 
                      key={event.id} 
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-default-50 transition-colors cursor-pointer"
                      onClick={() => handleEventSelect(event)}
                    >
                      <div 
                        className={`p-2 rounded-full`} 
                        style={{ backgroundColor: getEventTypeConfig(event.type).color + "1A", color: getEventTypeConfig(event.type).color }}
                      >
                        <Icon icon={getEventTypeConfig(event.type).icon} className="text-sm" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{event.title}</p>
                        <p className="text-xs text-default-500">{moment(event.start).format("MMM DD, YYYY")}</p>
                        <p className="text-xs text-default-400">
                          {moment(event.start).format("h:mm A")} - {moment(event.end).format("h:mm A")}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-default-500">No upcoming events.</p>
                )}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      {/* Event Details Modal */}
      <Modal isOpen={isEventModalOpen} onOpenChange={setIsEventModalOpen} placement="center" size="md">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-full`}
                    style={{
                      backgroundColor: getEventTypeConfig(selectedEvent?.type || '').color + "1A",
                      color: getEventTypeConfig(selectedEvent?.type || '').color,
                    }}
                  >
                    <Icon icon={getEventTypeConfig(selectedEvent?.type || '').icon} className="text-lg" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{selectedEvent?.title}</h3>
                    <p className="text-sm text-default-500 capitalize">{selectedEvent?.type} Event</p>
                  </div>
                </div>
              </ModalHeader>
              <ModalBody>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <Icon icon="lucide:calendar" className="text-default-400" />
                      <div>
                        <p className="text-sm font-medium">Date</p>
                        <p className="text-sm text-default-500">
                          {selectedEvent && moment(selectedEvent.start).format("MMMM DD, YYYY")}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Icon icon="lucide:clock" className="text-default-400" />
                      <div>
                        <p className="text-sm font-medium">Time</p>
                        <p className="text-sm text-default-500">
                          {selectedEvent && moment(selectedEvent.start).format("h:mm A")} -{" "}
                          {selectedEvent && moment(selectedEvent.end).format("h:mm A")}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:map-pin" className="text-default-400" />
                    <div>
                      <p className="text-sm font-medium">Location</p>
                      <p className="text-sm text-default-500">{selectedEvent?.location || "N/A"}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:user" className="text-default-400" />
                    <div>
                      <p className="text-sm font-medium">Organizer</p>
                      <p className="text-sm text-default-500">{selectedEvent?.organizer || "N/A"}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:users" className="text-default-400" />
                    <div>
                      <p className="text-sm font-medium">Attendees</p>
                      <p className="text-sm text-default-500">{selectedEvent?.attendees} people</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:info" className="text-default-400" />
                    <div>
                      <p className="text-sm font-medium">Status</p>
                      <Chip
                        size="sm"
                        color={
                          selectedEvent?.status === "confirmed"
                            ? "success"
                            : selectedEvent?.status === "tentative"
                            ? "warning"
                            : "danger"
                        }
                        variant="flat"
                      >
                        {selectedEvent?.status}
                      </Chip>
                    </div>
                  </div>

                  <Divider />

                  <div>
                    <p className="text-sm font-medium mb-2">Event Details</p>
                    <p className="text-sm text-default-600">{selectedEvent?.description || "No description provided."}</p>
                  </div>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  Close
                </Button>
                <Button color="warning" onPress={openEditModal}>
                  Edit Event
                </Button>
                <Button color="danger" onPress={handleDeleteEvent}>
                  Delete Event
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Add Event Modal */}
      <Modal isOpen={isAddEventModalOpen} onOpenChange={setIsAddEventModalOpen} placement="center" size="lg">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold">Add New Event</h3>
                <p className="text-sm text-default-500">Fill in the details to create a new event.</p>
              </ModalHeader>
              <ModalBody>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Event Title"
                    placeholder="Enter event title"
                    value={eventForm.title}
                    onValueChange={(value) => setEventForm(prev => ({ ...prev, title: value }))}
                    variant="bordered"
                    aria-label="Form input"
                  />
                  <Select
                    label="Event Type"
                    placeholder="Select event type"
                    selectedKeys={[eventForm.type]}
                    onSelectionChange={(keys) => setEventForm(prev => ({ ...prev, type: Array.from(keys)[0] as string }))}
                    variant="bordered"
                    aria-label="Form select"
                  >
                    {eventTypes.map((type) => (
                      <SelectItem key={type.key}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </Select>
                  <Input
                    label="Start Date & Time"
                    type="datetime-local"
                    value={moment(eventForm.start).format("YYYY-MM-DDTHH:mm")}
                    onValueChange={(value) => setEventForm(prev => ({ ...prev, start: new Date(value) }))}
                    variant="bordered"
                    aria-label="Form input"
                  />
                  <Input
                    label="End Date & Time"
                    type="datetime-local"
                    value={moment(eventForm.end).format("YYYY-MM-DDTHH:mm")}
                    onValueChange={(value) => setEventForm(prev => ({ ...prev, end: new Date(value) }))}
                    variant="bordered"
                    aria-label="Form input"
                  />
                  <Input
                    label="Location"
                    placeholder="e.g., Conference Room B"
                    value={eventForm.location}
                    onValueChange={(value) => setEventForm(prev => ({ ...prev, location: value }))}
                    variant="bordered"
                    aria-label="Form input"
                  />
                  <Input
                    label="Organizer"
                    placeholder="e.g., HR Department"
                    value={eventForm.organizer}
                    onValueChange={(value) => setEventForm(prev => ({ ...prev, organizer: value }))}
                    variant="bordered"
                    aria-label="Form input"
                  />
                  <Input
                    label="Attendees"
                    type="number"
                    placeholder="Number of attendees"
                    value={eventForm.attendees.toString()}
                    onValueChange={(value) => setEventForm(prev => ({ ...prev, attendees: parseInt(value) || 0 }))}
                    variant="bordered"
                    aria-label="Form input"
                  />
                  <Select
                    label="Status"
                    placeholder="Select status"
                    selectedKeys={[eventForm.status]}
                    onSelectionChange={(keys) => setEventForm(prev => ({ ...prev, status: Array.from(keys)[0] as string }))}
                    variant="bordered"
                    aria-label="Form select"
                  >
                    <SelectItem key="confirmed">Confirmed</SelectItem>
                    <SelectItem key="tentative">Tentative</SelectItem>
                    <SelectItem key="cancelled">Cancelled</SelectItem>
                  </Select>
                </div>
                <Textarea
                  label="Description"
                  placeholder="Provide event details"
                  value={eventForm.description}
                  onValueChange={(value) => setEventForm(prev => ({ ...prev, description: value }))}
                    rows={3}
                    variant="bordered"
                    aria-label="Form textarea"
                  />
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  Cancel
                </Button>
                <Button color="primary" onPress={handleAddEvent}>
                  Add Event
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Edit Event Modal */}
      <Modal isOpen={isEditEventModalOpen} onOpenChange={setIsEditEventModalOpen} placement="center" size="lg">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold">Edit Event</h3>
                <p className="text-sm text-default-500">Update the details of your event.</p>
              </ModalHeader>
              <ModalBody>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Event Title"
                    placeholder="Enter event title"
                    value={eventForm.title}
                    onValueChange={(value) => setEventForm(prev => ({ ...prev, title: value }))}
                    variant="bordered"
                    aria-label="Form input"
                  />
                  <Select
                    label="Event Type"
                    placeholder="Select event type"
                    selectedKeys={[eventForm.type]}
                    onSelectionChange={(keys) => setEventForm(prev => ({ ...prev, type: Array.from(keys)[0] as string }))}
                    variant="bordered"
                    aria-label="Form select"
                  >
                    {eventTypes.map((type) => (
                      <SelectItem key={type.key}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </Select>
                  <Input
                    label="Start Date & Time"
                    type="datetime-local"
                    value={moment(eventForm.start).format("YYYY-MM-DDTHH:mm")}
                    onValueChange={(value) => setEventForm(prev => ({ ...prev, start: new Date(value) }))}
                    variant="bordered"
                    aria-label="Form input"
                  />
                  <Input
                    label="End Date & Time"
                    type="datetime-local"
                    value={moment(eventForm.end).format("YYYY-MM-DDTHH:mm")}
                    onValueChange={(value) => setEventForm(prev => ({ ...prev, end: new Date(value) }))}
                    variant="bordered"
                    aria-label="Form input"
                  />
                  <Input
                    label="Location"
                    placeholder="e.g., Conference Room B"
                    value={eventForm.location}
                    onValueChange={(value) => setEventForm(prev => ({ ...prev, location: value }))}
                    variant="bordered"
                    aria-label="Form input"
                  />
                  <Input
                    label="Organizer"
                    placeholder="e.g., HR Department"
                    value={eventForm.organizer}
                    onValueChange={(value) => setEventForm(prev => ({ ...prev, organizer: value }))}
                    variant="bordered"
                    aria-label="Form input"
                  />
                  <Input
                    label="Attendees"
                    type="number"
                    placeholder="Number of attendees"
                    value={eventForm.attendees.toString()}
                    onValueChange={(value) => setEventForm(prev => ({ ...prev, attendees: parseInt(value) || 0 }))}
                    variant="bordered"
                    aria-label="Form input"
                  />
                  <Select
                    label="Status"
                    placeholder="Select status"
                    selectedKeys={[eventForm.status]}
                    onSelectionChange={(keys) => setEventForm(prev => ({ ...prev, status: Array.from(keys)[0] as string }))}
                    variant="bordered"
                    aria-label="Form select"
                  >
                    <SelectItem key="confirmed">Confirmed</SelectItem>
                    <SelectItem key="tentative">Tentative</SelectItem>
                    <SelectItem key="cancelled">Cancelled</SelectItem>
                  </Select>
                </div>
                <Textarea
                  label="Description"
                  placeholder="Provide event details"
                  value={eventForm.description}
                  onValueChange={(value) => setEventForm(prev => ({ ...prev, description: value }))}
                    rows={3}
                    variant="bordered"
                    aria-label="Form textarea"
                  />
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  Cancel
                </Button>
                <Button color="primary" onPress={handleEditEvent}>
                  Save Changes
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}