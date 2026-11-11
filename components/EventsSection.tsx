"use client";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { getEvents } from "@/lib/events";
import EventCard from "./EventCard";
import Link from "next/link";
import type { Event } from "@/data/events";

export function EventsSection() {
  const upcomingEvents = getEvents("upcoming");
  const pastEvents = getEvents("past");
  const participatedEvents = getEvents("participated");

  return (
    <section id="events" className="pt-8 pb-20 lg:pb-32 bg-background">
      <div className="container mx-auto px-4">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <Badge variant="outline" className="mb-4 uppercase tracking-wider">
              Events
            </Badge>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              EVENTS &amp; TOURNAMENTS
            </h1>
          </div>

          <Button variant="link" asChild className="text-primary uppercase gap-1 p-0 h-auto">
            <Link href="/contact">
              Ask about an event <ChevronRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="upcoming" className="w-full">
          <TabsList className="w-full md:w-auto mb-8">
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="past">Past Events</TabsTrigger>
            <TabsTrigger value="participated">Participated</TabsTrigger>
          </TabsList>

          {/* UPCOMING */}
          <TabsContent value="upcoming">
            <EventsGrid events={upcomingEvents} cols="md:grid-cols-2" />
          </TabsContent>

          {/* PAST */}
          <TabsContent value="past">
            <EventsGrid events={pastEvents} cols="md:grid-cols-2 lg:grid-cols-3" />
          </TabsContent>

          {/* PARTICIPATED */}
          <TabsContent value="participated">
            <EventsGrid
              events={participatedEvents}
              cols="md:grid-cols-2 lg:grid-cols-3"
            />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

/* ---------- reusable grid ---------- */
function EventsGrid({ events, cols }: { events: Event[]; cols: string }) {
  if (!events?.length) {
    return (
      <p className="text-center mt-10 text-muted-foreground">
        No events found
      </p>
    );
  }

  return (
    <div className={`grid ${cols} gap-4`}>
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}
