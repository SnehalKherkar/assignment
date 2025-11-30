
"use client";
import React, { useEffect, useState } from "react";
import Filters from "./components/Filters";
import MapView from "./components/MapView";
import ListView from "./components/ListView";
import PropertyDrawer from "./components/PropertyDrawer";
import EnquiryModal from "./components/EnquiryModal";
import axios from "axios";
import {
  Container,
  Box,
  ToggleButtonGroup,
  ToggleButton,
  Button,
  Stack,
} from "@mui/material";

export default function Page() {
  const [filters, setFilters] = useState({});
  const [properties, setProperties] = useState([]);
  const [view, setView] = useState("map");
  const [selected, setSelected] = useState(null);
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showCreate, setShowCreate] = useState(false);

async function load(filtersState = {}) {
  try {
    setLoading(true)
    const qs = new URLSearchParams()
    if (filtersState.type) qs.set('type', filtersState.type)
    if (filtersState.saleMode) qs.set('saleMode', filtersState.saleMode)
    if (filtersState.usage) qs.set('usage', filtersState.usage)
    if (filtersState.minPrice) qs.set('minPrice', filtersState.minPrice)
    if (filtersState.maxPrice) qs.set('maxPrice', filtersState.maxPrice)
    if (filtersState.q) qs.set('q', filtersState.q)

    const res = await axios.get('/api/properties?' + qs.toString())

    const normalized = (res.data || []).map(p => ({
      ...p,
      lat: p.lat === undefined ? undefined : Number(p.lat),
      lng: p.lng === undefined ? undefined : Number(p.lng)
    }))
    console.log('loaded properties', normalized)
    setProperties(normalized)
  } catch (err) {
    console.error(err)
    alert('Failed to load properties')
  } finally {
    setLoading(false)
  }
}


  useEffect(() => {
    load({});
  }, []);

  useEffect(() => {
    load(filters);
  }, [filters]);

  function handleViewChange(_, v) {
    if (v) setView(v);
  }

  function openEnquiry(p) {
    setSelected(p);
    setShowEnquiry(true);
  }

  function onEnquirySuccess() {
    setShowEnquiry(false);
  }

  function handleLocate(loc) {
    setUserLocation(loc);
  }

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>

      <Box
        sx={{
          mb: 2,
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
        }}
      >
   
        <Box sx={{ width: "100%" }}>
          <Filters onChange={setFilters} />
        </Box>

   
        <Stack direction="row" spacing={1} alignItems="center">
          <ToggleButtonGroup value={view} exclusive onChange={handleViewChange}>
            <ToggleButton value="map">Map View</ToggleButton>
            <ToggleButton value="list">List View</ToggleButton>
          </ToggleButtonGroup>
        </Stack>
      </Box>

   
      <Box>
        {view === "map" ? (
          <MapView
            properties={properties}
            filters={filters}
            onViewDetails={(p) => setSelected(p)}
            onEnquire={openEnquiry}
            onLocate={handleLocate}
            userLocation={userLocation}
          />
        ) : (
          <ListView
            properties={properties}
            onViewDetails={(p) => setSelected(p)}
          />
        )}
      </Box>


      <PropertyDrawer
        property={selected}
        onClose={() => setSelected(null)}
        onEnquire={openEnquiry}
      />

      {showEnquiry && (
        <EnquiryModal
          property={selected}
          onClose={() => setShowEnquiry(false)}
          onSuccess={onEnquirySuccess}
        />
      )}
    </Container>
  );
}


