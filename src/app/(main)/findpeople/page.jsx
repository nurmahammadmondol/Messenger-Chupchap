
"use client";

import { useState } from "react";
import { Search, UserPlus, Check, X, Clock, Users } from "lucide-react";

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
    <div className={`avatar placeholder`}>
      <div className={`${person.color} text-gray-600 w-10 rounded-full`}>
        <span className="text-sm font-semibold">
          {person.name.charAt(0)}
        </span>
      </div>
    </div>
  );

  return (
    <section className="w-full p-5 sm:p-6 rounded-xl border border-gray-200 bg-white">
      {/* Header */}
      <div className="mb-5">
        

        <h2 className=" text-2xl font-bold text-gray-900">
          Find People
        </h2>

        <p className="mt-1 text-sm text-base-content/50">
          Discover people and grow your Chupchap community.
        </p>
      </div>

      {/* Tabs */}
      <div className="tabs tabs-boxed mb-5 flex w-full flex-wrap gap-1 bg-base-200/60 p-1">
        <button
          onClick={() => setActiveTab("find")}
          className={`tab flex-1 gap-2 ${
            activeTab === "find"
              ? "tab-active bg-red-500 text-white"
              : ""
          }`}
        >
          <Users size={16} />
          Find People
        </button>

        <button
          onClick={() => setActiveTab("received")}
          className={`tab flex-1 gap-2 ${
            activeTab === "received"
              ? "tab-active bg-red-500 text-white"
              : ""
          }`}
        >
          Received
          <span className="badge badge-sm">
            {received.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab("sent")}
          className={`tab flex-1 gap-2 ${
            activeTab === "sent"
              ? "tab-active bg-red-500 text-white"
              : ""
          }`}
        >
          Sent
          <span className="badge badge-sm">
            {sent.length}
          </span>
        </button>
      </div>

      {/* Find People */}
      {activeTab === "find" && (
        <div>
          <div className="relative mb-4">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40"
            />
            <input
              type="text"
              placeholder="Search by name or username..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input input-bordered w-full bg-base-200/50 pl-10 focus:border-red-400 focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            {filteredPeople.map((person) => (
              <div
                key={person.id}
                className="flex items-center justify-between gap-3 rounded-xl p-3 transition hover:bg-base-200/60"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <PersonAvatar person={person} />
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold">
                      {person.name}
                    </h3>
                    <p className="text-xs text-base-content/50">
                      {person.username}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => sendRequest(person)}
                  className="btn btn-sm border-0 bg-red-500 text-white hover:bg-red-600"
                >
                  <UserPlus size={14} />
                  Request
                </button>
              </div>
            ))}

            {filteredPeople.length === 0 && (
              <p className="py-10 text-center text-sm text-base-content/50">
                No people found.
              </p>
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
                className="flex items-center justify-between gap-3 rounded-xl p-3 transition hover:bg-base-200/60"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <PersonAvatar person={person} />
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold">
                      {person.name}
                    </h3>
                    <p className="text-xs text-base-content/50">
                      Wants to connect
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 gap-2">
                  <button
                    onClick={() => acceptRequest(person)}
                    className="btn btn-xs border-0 bg-red-500 text-white hover:bg-red-600"
                  >
                    <Check size={13} />
                    Accept
                  </button>

                  <button
                    onClick={() => declineRequest(person)}
                    className="btn btn-xs bg-base-200 text-base-content hover:bg-base-300"
                  >
                    <X size={13} />
                    Decline
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="py-10 text-center text-sm text-base-content/50">
              No pending requests.
            </p>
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
                className="flex items-center justify-between gap-3 rounded-xl p-3 transition hover:bg-base-200/60"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <PersonAvatar person={person} />
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold">
                      {person.name}
                    </h3>
                    <p className="text-xs text-base-content/50">
                      {person.username}
                    </p>
                  </div>
                </div>

                <span className="badge badge-warning badge-outline gap-1">
                  <Clock size={12} />
                  Pending
                </span>
              </div>
            ))
          ) : (
            <p className="py-10 text-center text-sm text-base-content/50">
              You haven't sent any requests.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
