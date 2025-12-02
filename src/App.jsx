import React, { useState, useEffect } from 'react'
import { motion } from "framer-motion";
import {
  Sparkles,
  BookOpen,
  ChevronDownIcon,
  CalendarIcon,
  Star,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Spinner } from "@/components/ui/spinner";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const restaurants = [
  {
    "id": "12345678",
    "name": "Cactus & Curry",
    "description": "Modern Indian flavors with Southwest touches.",
    "cuisine": "Indian",
    "$$": "$$",
    "rating": 4.4,
    "image": "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSy7qK-BBNrFDkXlbNNFxKQ0r14dh0SlwNZIoQ9kpzn4TiRsLjnJnj2-cjFqGLBYagR8cDW931vzuBxOmVbAcekxkf2XCdWOt9eLFGNwObW6COgiKSibD1xOv5zllKH-HIojHKlwhOaA5fbH=s1360-w1360-h1020-rw",
    "street": "1234 W. Fifth Street",
    "city": "Phoenix",
    "state": "AZ",
    "availability": {
      '11-18-2025': ["19:00:00","19:30:00", "20:00:00", "21:30:00"],
      '11-20-2025': ["19:30:00","20:30:00", "21:00:00", "21:30:00"],
      '11-21-2025': ["18:00:00","18:30:00", "19:30:00", "21:00:00"],
      '11-23-2025': ["19:00:00","19:30:00", "20:30:00", "21:00:00"],
      '11-24-2025': ["17:30:00","18:30:00", "19:30:00", "20:30:00"],
    }
  },
  {
    "id": "12121212",
    "name": "Full Moon Izakaya",
    "description": "Slow-simmered broths and hand-pulled noodles.",
    "cuisine": "Japanese",
    "$$": "$",
    "rating": 4.5,
    "image": "https://lh3.googleusercontent.com/p/AF1QipMlbfuVjNDV8xIK0BJ1Jx7K3gveKDjyoy5eF_eT=s1360-w1360-h1020-rw",
    "street": "1234 W. Fifth Street",
    "city": "Phoenix",
    "state": "AZ",
    "availability": {
      '11-18-2025': ["19:00:00","19:30:00", "20:00:00", "21:30:00"],
      '11-19-2025': ["19:30:00","20:30:00", "21:00:00", "21:30:00"],
      '11-20-2025': ["18:00:00","18:30:00", "19:30:00", "21:00:00"],
      '11-22-2025': ["19:00:00","19:30:00", "20:30:00", "21:00:00"],
      '11-23-2205': ["17:30:00","18:30:00", "19:30:00", "20:30:00"],
    }
  },
  {
    "id":"34343434",
    "name": "Desert Ramen Bar",
    "description": "Slow-simmered broths and hand-pulled noodles.",
    "cuisine": "Japanese",
    "$$": "$$",
    "rating": 4.7,
    "image": "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSy7qK-BBNrFDkXlbNNFxKQ0r14dh0SlwNZIoQ9kpzn4TiRsLjnJnj2-cjFqGLBYagR8cDW931vzuBxOmVbAcekxkf2XCdWOt9eLFGNwObW6COgiKSibD1xOv5zllKH-HIojHKlwhOaA5fbH=s1360-w1360-h1020-rw",
    "street": "1234 W. Fifth Street",
    "city": "Phoenix",
    "state": "AZ",
    "availability": {
      '11-19-2025': ["19:00:00","19:30:00", "20:00:00", "21:30:00"],
      '11-21-2025': ["19:30:00","20:30:00", "21:00:00", "21:30:00"],
      '11-23-2025': ["18:00:00","18:30:00", "19:30:00", "21:00:00"],
      '11-24-2025': ["19:00:00","19:30:00", "20:30:00", "21:00:00"],
      '11-26-2025': ["17:30:00","18:30:00", "19:30:00", "20:30:00"],
    }
  },
  {
    "id": "56565656",
    "name": "Sonoran Grill",
    "description": "Mesquite-grilled carne asada and street tacos.",
    "cuisine": "Mexican",
    "$$": "$$",
    "rating": 4.5,
    "image": "https://lh3.googleusercontent.com/p/AF1QipMlbfuVjNDV8xIK0BJ1Jx7K3gveKDjyoy5eF_eT=s1360-w1360-h1020-rw",
    "street": "1234 W. Fifth Street",
    "city": "Phoenix",
    "state": "AZ",
    "availability": {
      '11-19-2025': ["19:00:00","19:30:00", "20:00:00", "21:30:00"],
      '11-21-2025': ["19:30:00","20:30:00", "21:00:00", "21:30:00"],
      '11-22-2025': ["18:00:00","18:30:00", "19:30:00", "21:00:00"],
      '11-24-2025': ["19:00:00","19:30:00", "20:30:00", "21:00:00"],
      '11-25-2025': ["17:30:00","18:30:00", "19:30:00", "20:30:00"],
    }
  },
];
const staticServer = 'https://tgallant-file-server.ngrok.app';
// const fastApiServer = 'https://tgallant-mcp-server.ngrok.app';

function App() {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [numberOfPeople, setNumberOfPeople] = useState(0);
  const [busy, setBusy] = useState(false);
  const [availableDates, setAvailableDates] = useState([]);
  const [availableDateTimes, setAvailableDateTimes] = useState({});
  const [availableTimes, setAvailableTimes] = useState([]);
  const [openTime, setOpenTime] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState({});
  const [showBooked, setShowBooked] = useState(false);
  const [isBookingReady, setIsBookingReady] = useState(false);


  const clearAll = () => {
    setSelectedRestaurant({})
    setShowBooked(false);
    setAvailableDates([]);
    setAvailableDateTimes({});
    setDate('');
    setTime('');
  };

  const disableUnavailableDates = (day) => {
    return !availableDates.includes(day.toDateString());
  };

  // useEffect(() => {
  //   const getRandomNumber = () => Math.floor((Math.random()) * 4);
  //   const random = getRandomNumber();
  //   setSelectedRestaurant(restaurants[random]);
  //   setNumberOfPeople(2);
  // }, []);

  useEffect(() => {
    setIsBookingReady(numberOfPeople > 0 && date.length > 0 && time.length > 0);
  }, [numberOfPeople, date, time]);

  useEffect(() => {
    const formatDate = (dateString) => {
      const parts = dateString.split('-');
      const month = parseInt(parts[0], 10) - 1;
      const day = parseInt(parts[1], 10);
      const year = parseInt(parts[2], 10);
      return new Date(year, month, day).toDateString();
    };

    const updatedDateTimes = {};
    const updatedDates = [];
    console.log({ selectedRestaurant });
    if (Object.entries(selectedRestaurant).length > 0) {
      Object.keys(selectedRestaurant?.availability).forEach((entry) => {
        const formatted= formatDate(entry);
        updatedDateTimes[formatted] = selectedRestaurant.availability[entry];
        updatedDates.push(formatted);
      });
      console.log({ updatedDates, updatedDateTimes });
      setAvailableDates(updatedDates);
      setAvailableDateTimes(updatedDateTimes);
      if (updatedDates.length > 0) setDate(updatedDates[0]);
    }
  }, [selectedRestaurant]);

  useEffect(() => {
    if (date) {
      setAvailableTimes(availableDateTimes[date]);
    }
  }, [date, availableDateTimes]);

  const convertMilitary = (military) => {
    const [hours, minutes, seconds] = military.split(':');
    const dateObj = new Date(2000, 0, 1, hours, minutes, seconds);

    const standard = dateObj.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });

    return standard;
  };

  const makeReservation = () => {
    console.log('Call api to book the available times');
    setBusy(true);
    setTimeout(() => {
      setShowBooked(true);
      setBusy(false);
    }, 4000);
  };

  const expandWindow = async () => {
    try {
      await window.openai?.requestDisplayMode({ mode: "fullscreen" });
    } catch(e) {
      console.warn('Fullscreen mode not available:', e);
    }
  };

  const getToolOutput = () => {
    return window.openai?.toolOutput || null;
  };

  useEffect(() => {
    const handleToolOutput = (maybeOutput) => {
      const toolOutput = maybeOutput ?? getToolOutput();
      console.log('Checking tool output:', toolOutput);

      if (toolOutput && typeof toolOutput === 'object') {
        console.log('Tool output received:', toolOutput);
        if (toolOutput?.restaurant) {
          setSelectedRestaurant(toolOutput?.restaurant);
        }
      }
    };
    handleToolOutput();

    console.log('OpenAI globals updated:', event?.detail);
    const handleOpenaiGlobalsUpdate = (event) => {
      console.log('OpenAI globals updated:', event.detail);

      // Prefer the output carried on the event, if present
      const detail = event?.detail;
      const eventOutput =
        detail?.toolOutput ??
        detail?.tool_response?.output ?? // some integrations use this shape
        null;

      handleToolOutput(eventOutput);
    };

    window.addEventListener('openai:set_globals', handleOpenaiGlobalsUpdate);
    window.addEventListener("openai:tool_response", handleOpenaiGlobalsUpdate);
    return () => {
      window.removeEventListener('openai:set_globals', handleOpenaiGlobalsUpdate);
      window.removeEventListener('openai:tool_response', handleOpenaiGlobalsUpdate);
    };
  }, []);

  return (
      <div className="recomm-header-container">
        <div
          className="recomm-header flex mx-auto max-w-6xl px-6 pt-10"
          style={{ justifyContent: "space-between" }}
        >
          <div className="flex items-center gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl  ring-1 ring-white/10">
              <img src={`${staticServer}/images/dining.png`} alt="Dining Icon" />
            </div>
            <div className="leading-tight">
              <h1 className="text-xl md:text-2xl font-semibold tracking-tight">
                Restaurant Reservations
              </h1>
              <p className="text-xs md:text-sm">
                Let's Book your place
              </p>
            </div>
          </div>

          <Button
            id="fullscreen"
            variant="secondary"
            className="rounded-2xl"
            onClick={() => expandWindow()}
          >
            Expand
          </Button>
        </div>

        <div className="mx-auto max-w-6xl px-6 py-10">
          {!showBooked
            ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 lg:grid-cols-5 gap-6"
              >
                <Card className="col-span-1 lg:col-span-3 border-slate-400/10 bg-white">
                  <CardContent className="bg-white">
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles className="h-5 w-5 text-blue-950"/>
                      <h2 className="text-lg font-medium text-blue-950">
                        Lets book your reservation
                      </h2>
                    </div>

                    <div className="space-y-4 mx-5">
                      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                        <div className="flex-grow">
                          <h3 className="text-xl font-bold text-gray-900">
                            {selectedRestaurant?.name}
                          </h3>
                          <p className="text-gray-500 font-medium">
                            {selectedRestaurant?.cuisine}
                          </p>
                          <p className="text-gray-600">
                            {selectedRestaurant?.street}
                          </p>
                          <p className="italic text-gray-600">
                            {selectedRestaurant?.description}
                          </p>
                        </div>

                        <div className="w-full md:w-40 h-28 overflow-hidden rounded-xl flex-shrink-0">
                          <img
                            src={selectedRestaurant?.image}
                            style={{width: '100%', heigh: '100%'}}
                            alt="restaurants"
                          />
                        </div>
                      </div>
                    </div>

                    <hr className="border-gray-300 my-4"/>

                    <div className="flex gap-4 justify-between text-blue-950">
                      <div className="flex flex-col gap-3">
                        <Label htmlFor="people" className="px-1">
                          Number of people
                        </Label>
                        <Select
                          id="people"
                          value={numberOfPeople}
                          onValueChange={setNumberOfPeople}
                        >
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="How many"/>
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              <SelectItem value={1}>1 person</SelectItem>
                              {Array.from({length: 9}, (_, i) => i + 2).map(
                                (number) => (
                                  <SelectItem
                                    key={number}
                                    value={number}
                                  >{`${number} people`}</SelectItem>
                                )
                              )}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex flex-col gap-3">
                        <Label htmlFor="date-picker" className="px-1">
                          Date
                        </Label>
                        <Popover open={openTime} onOpenChange={setOpenTime}>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              id="date-picker"
                              className="w-32 justify-between font-normal"
                            >
                              {date ? date : "Select date"}
                              <ChevronDownIcon/>
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent
                            className="w-auto overflow-hidden p-0"
                            align="start"
                          >
                            <Calendar
                              mode="single"
                              selected={date}
                              captionLayout="dropdown"
                              disabled={disableUnavailableDates}
                              onSelect={(date) => {
                                setDate(date.toDateString());
                                setOpenTime(false);
                              }}
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                      <div className="flex flex-col gap-3">
                        <Label htmlFor="people" className="px-1">
                          Available Time Slots
                        </Label>
                        <Select id="times" value={time} onValueChange={setTime}>
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select Time"/>
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              {availableTimes.map((time) => (
                                <SelectItem key={time} value={time}>
                                  {convertMilitary(time)}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="flex justify-end pt-1 mt-2">
                      <Button
                        size="lg"
                        className="rounded-2xl bg-blue-600 text-white"
                        onClick={() => makeReservation()}
                        disabled={!isBookingReady}
                      >
                        {busy ? (
                          <Spinner className="mr-2 h-4 w-4"/>
                        ) : (
                          <BookOpen className="mr-2 h-4 w-4"/>
                        )}
                        Book it!
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>)
            : (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 lg:grid-cols-5 gap-6"
              >
                <Card className="col-span-1 lg:col-span-2 border-slate-400/10 bg-white overflow-hidden py-0">
                  <CardContent className="bg-white px-0 space-y-3">
                    <div className="flex flex-col m-4">
                      <div className="border-b-2 border-gray-300 pb-4 flex justify-center">
                        <h1 className="text-2xl font-bold text-[#1e293b] flex items-center">
                          <Star className="w-6 h-6 mr-3 fill-current" />
                          You're All Set!
                        </h1>
                      </div>
                    </div>
                    <div className="bg-gray-50 border border-gray-200 p-4 rounded-xl shadow-md space-y-2 mx-5">
                      <h2 className="text-lg font-semibold text-gray-700">
                        Your Booking Details
                      </h2>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-gray-600 gap-1">
                          <CalendarIcon className="h-5 w-5 text-blue-950" />
                          <span className="font-medium">Date: </span>
                        </div>
                        <span className="text-gray-800 font-bold">{date}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-gray-600">
                          <span className="font-medium">Reservation Time:</span>
                        </div>

                        <span className="text-3xl font-extrabold text-[#7c3aed]">
                          {convertMilitary(time)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 pt-2 text-center">
                        Reservation for {numberOfPeople} people
                      </p>
                    </div>
                    <div className="space-y-4 mx-5">
                      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                        <div className="flex-grow">
                          <h3 className="text-xl font-bold text-gray-900">
                            {selectedRestaurant?.name}
                          </h3>
                          <p className="text-gray-500 font-medium">
                            {selectedRestaurant?.cuisine}
                          </p>
                          <p className="text-gray-600">
                            {selectedRestaurant?.street}
                          </p>
                          <p className="italic text-gray-600">
                            {selectedRestaurant?.description}
                          </p>
                        </div>

                        <div className="w-full md:w-40 h-28 overflow-hidden rounded-xl flex-shrink-0">
                          <img
                            src={selectedRestaurant?.image}
                            style={{ width: '100%', heigh: '100%' }}
                            alt="restaurants"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>)
          }
        </div>
      </div>
  )
}

export default App
