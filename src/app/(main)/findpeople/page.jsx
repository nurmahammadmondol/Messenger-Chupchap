
"use client";

import { useState } from "react";
import {
  Search,
  UserPlus,
  Check,
  X,
  Clock,
  Users,
  UserRound,
} from "lucide-react";

const peopleData = [
  { id: 1, name: "Nusrat Jahan", username: "@nusratj", color: "bg-rose-100" },
  { id: 2, name: "Samiul Islam", username: "@samiul", color: "bg-blue-100" },
  { id: 3, name: "Mahin Ahmed", username: "@mahin_a", color: "bg-emerald-100" },
  { id: 4, name: "Rahim Khan", username: "@rahim_k", color: "bg-amber-100" },
  { id: 5, name: "Tanvir Hasan", username: "@tanvir", color: "bg-purple-100" },
];

const receivedData = [
  { id: 6, name: "Raihan Kabir", username: "@raihan", color: "bg-rose-100" },
  { id: 7, name: "Min Akter", username: "@minakter", color: "bg-blue-100" },
  { id: 8, name: "Arif Hossain", username: "@arif_h", color: "bg-emerald-100" },
];

const sentData = [
  { id: 9, name: "Sakib Hasan", username: "@sakib", color: "bg-amber-100" },
  { id: 10, name: "Nadia Islam", username: "@nadia", color: "bg-purple-100" },
];

export default function FindPeople() {
  const [activeTab, setActiveTab] = useState("find");
  const [search, setSearch] = useState("");
  const [people, setPeople] = useState(peopleData);
  const [received, setReceived] = useState(receivedData);
  const [sent, setSent] = useState(sentData);

  const sendRequest = (person) => {
    setPeople((prev) => prev.filter((p) => p.id !== person.id));
    setSent((prev) => [...prev, person]);
  };

  const acceptRequest = (person) => {
    setReceived((prev) => prev.filter((p) => p.id !== person.id));
  };

  const declineRequest = (person) => {
    setReceived((prev) => prev.filter((p) => p.id !== person.id));
  };

  const filteredPeople = people.filter(
    (person) =>
      person.name.toLowerCase().includes(search.toLowerCase()) ||
      person.username.toLowerCase().includes(search.toLowerCase())
  );

  const PersonAvatar = ({ person }) => (
    <div className="avatar placeholder shrink-0">
      <div
        className={`${person.color} flex w-10 h-10 sm:w-11 sm:h-11 items-center justify-center rounded-full text-gray-700`}
      >
        <span className="text-sm font-bold">
          {person.name.charAt(0)}
        </span>
      </div>
    </div>
  );

  const tabs = [
    {
      id: "find",
      label: "Find People",
      icon: Users,
    },
    {
      id: "received",
      label: "Received",
      icon: UserRound,
      count: received.length,
    },
    {
      id: "sent",
      label: "Sent",
      icon: Clock,
      count: sent.length,
    },
  ];

  return (
    <section className="w-full rounded-xl sm:rounded-2xl border border-base-300/70 bg-base-100 p-3 sm:p-5 lg:p-6">

      {/* Header */}
      <div className="mb-5 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-base-content">
          Find People
        </h2>

        <p className="mt-1 text-xs sm:text-sm text-base-content/55">
          Discover people and grow your Chupchap community.
        </p>
      </div>

      {/* Tabs */}
      <div className="tabs tabs-boxed mb-5 grid grid-cols-3 gap-1 bg-base-200/70 p-1 sm:flex sm:w-fit">

        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`tab flex h-10 min-w-0 gap-1.5 px-2 text-xs sm:h-11 sm:gap-2 sm:px-4 sm:text-sm transition-all duration-200 ${
                activeTab === tab.id
                  ? "tab-active bg-red-500 text-white font-semibold shadow-sm"
                  : "text-base-content/65 hover:text-base-content"
              }`}
            >
              <Icon size={16} className="shrink-0" />

              <span className="truncate">
                {tab.label}
              </span>

              {tab.count !== undefined && (
                <span
                  className={`badge badge-xs sm:badge-sm border-0 ${
                    activeTab === tab.id
                      ? "bg-white/20 text-white"
                      : "bg-base-300 text-base-content"
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}

      </div>

      {/* Find People */}
      {activeTab === "find" && (
        <div>

          {/* Search */}
          <div className="relative mb-4 sm:mb-5">
            <Search
              size={17}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40"
            />

            <input
              type="text"
              placeholder="Search by name or username..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input input-bordered h-11 sm:h-12 w-full bg-base-200/50 pl-10 text-sm focus:border-red-400 focus:outline-none"
            />
          </div>

          {/* People List */}
          <div className="space-y-2">

            {filteredPeople.map((person) => (
              <div
                key={person.id}
                className="flex items-center justify-between gap-2 sm:gap-3 rounded-xl border border-transparent p-2.5 sm:p-3 transition-all duration-200 hover:border-base-300 hover:bg-base-200/50"
              >

                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <PersonAvatar person={person} />

                  <div className="min-w-0">
                    <h3 className="truncate text-xs sm:text-sm font-semibold text-base-content">
                      {person.name}
                    </h3>

                    <p className="mt-0.5 truncate text-[11px] sm:text-xs text-base-content/50">
                      {person.username}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => sendRequest(person)}
                  title="Send friend request"
                  aria-label={`Send request to ${person.name}`}
                  className="btn btn-sm h-9 min-h-9 w-9 min-w-9 shrink-0 border-0 bg-red-500 px-0 text-white hover:bg-red-600 sm:w-auto sm:px-3"
                >
                  <UserPlus size={16} />

                  <span className="hidden sm:inline">
                    Request
                  </span>
                </button>

              </div>
            ))}

            {filteredPeople.length === 0 && (
              <div className="py-12 text-center">
                <Users
                  size={32}
                  className="mx-auto mb-2 text-base-content/25"
                />
                <p className="text-sm font-medium text-base-content/60">
                  No people found.
                </p>
                <p className="mt-1 text-xs text-base-content/40">
                  Try searching with another name.
                </p>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Received Requests */}
      {activeTab === "received" && (
        <div className="space-y-2">

          {received.length > 0 ? (
            received.map((person) => (
              <div
                key={person.id}
                className="flex items-center justify-between gap-2 sm:gap-3 rounded-xl border border-transparent p-2.5 sm:p-3 transition-all hover:border-base-300 hover:bg-base-200/50"
              >

                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <PersonAvatar person={person} />

                  <div className="min-w-0">
                    <h3 className="truncate text-xs sm:text-sm font-semibold">
                      {person.name}
                    </h3>

                    <p className="mt-0.5 text-[11px] sm:text-xs text-base-content/50">
                      Wants to connect
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 gap-1.5 sm:gap-2">

                  <button
                    onClick={() => acceptRequest(person)}
                    title="Accept request"
                    aria-label={`Accept ${person.name}'s request`}
                    className="btn btn-sm h-9 min-h-9 w-9 min-w-9 border-0 bg-red-500 px-0 text-white hover:bg-red-600 sm:w-auto sm:px-3"
                  >
                    <Check size={16} />
                    <span className="hidden sm:inline">Accept</span>
                  </button>

                  <button
                    onClick={() => declineRequest(person)}
                    title="Decline request"
                    aria-label={`Decline ${person.name}'s request`}
                    className="btn btn-sm h-9 min-h-9 w-9 min-w-9 border-0 bg-base-200 px-0 text-base-content hover:bg-base-300 sm:w-auto sm:px-3"
                  >
                    <X size={16} />
                    <span className="hidden sm:inline">Decline</span>
                  </button>

                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center">
              <UserRound
                size={32}
                className="mx-auto mb-2 text-base-content/25"
              />
              <p className="text-sm font-medium text-base-content/60">
                No pending requests.
              </p>
            </div>
          )}

        </div>
      )}

      {/* Sent Requests */}
      {activeTab === "sent" && (
        <div className="space-y-2">

          {sent.length > 0 ? (
            sent.map((person) => (
              <div
                key={person.id}
                className="flex items-center justify-between gap-2 sm:gap-3 rounded-xl border border-transparent p-2.5 sm:p-3 transition-all hover:border-base-300 hover:bg-base-200/50"
              >

                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <PersonAvatar person={person} />

                  <div className="min-w-0">
                    <h3 className="truncate text-xs sm:text-sm font-semibold">
                      {person.name}
                    </h3>

                    <p className="mt-0.5 text-[11px] sm:text-xs text-base-content/50">
                      {person.username}
                    </p>
                  </div>
                </div>

                <span className="badge badge-warning badge-outline h-7 shrink-0 gap-1 px-2 text-[10px] sm:text-xs">
                  <Clock size={12} />
                  Pending
                </span>

              </div>
            ))
          ) : (
            <div className="py-12 text-center">
              <Clock
                size={32}
                className="mx-auto mb-2 text-base-content/25"
              />
              <p className="text-sm font-medium text-base-content/60">
                You haven't sent any requests.
              </p>
            </div>
          )}

        </div>
      )}

    </section>
  );
}
