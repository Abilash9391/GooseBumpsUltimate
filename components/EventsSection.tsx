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
import { useState } from "react";
import { useLocationHash } from "@/hooks/use-location-hash";
import { getEvents } from "@/lib/events";
import EventCard from "./EventCard";
import Link from "next/link";
import type { Event } from "@/data/events";

const EVENT_TABS = ["upcoming", "past", "participated"] as const;
type EventTab = (typeof EVENT_TABS)[number];

function isEventTab(value: string): value is EventTab {
  return (EVENT_TABS as readonly string[]).includes(value);
}

export function EventsSection() {
  const [tab, setTab] = useState<EventTab>("upcoming");

  // Deep links such as /events#past open the matching tab.
  useLocationHash((hash, isChange) => {
    if (!isEventTab(hash)) return;
    setTab(hash);
    if (isChange) {
      document.getElementById("events")?.scrollIntoView({ behavior: "smooth" });
    }
  });

  const upcomingEvents = getEvents("upcoming");
  const pastEvents = getEvents("past");
  const participatedEvents = getEvents("participated");

  return (
    <section id="events" className="pt-8 pb-20 lg:pb-32 bg-background scroll-mt-24">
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
            <Link href="/contact#events">
              Ask about an event <ChevronRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Tabs */}
        <Tabs
          value={tab}
          onValueChange={(value) => setTab(value as EventTab)}
          className="w-full"
        >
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
