"use client";

import { useEffect, useMemo, useState } from "react";
import { fetchCheeseBatches } from "@/util/requests/cheeseBatches";
import { RacksContent } from "./components/RacksContent";
import '../../styles/dashboard-common.css';

export default function Racks() {
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError("");
        setBatches(await fetchCheeseBatches());
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : "Не удалось загрузить камеры.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const locations = useMemo(() => {
    const groups = new Map();
    batches.forEach((batch) => {
      const location = batch.location?.trim() || "Место не указано";
      const items = groups.get(location) ?? [];
      items.push(batch);
      groups.set(location, items);
    });
    return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b, "ru", { numeric: true }));
  }, [batches]);

  return <RacksContent error={error} loading={loading} locations={locations} />;
}
