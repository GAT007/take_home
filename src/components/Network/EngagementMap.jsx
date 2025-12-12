import React from "react";
import { Typography, Box, Chip } from "@mui/material";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import mylistings from "../../data/dummydata.js";
import instituteIconPng from "/assets/institute_map.png";
import {Icon} from "leaflet";
import "leaflet/dist/leaflet.css";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";


function EngagementMap() {
  const defaultCenter = [33.753746, -84.38633];
  const instituteIcon = new Icon({
          iconUrl: instituteIconPng,
          iconSize: [60, 60]
      });

  return (
    <Box sx={{ height: "90vh", display: "flex", flexDirection: "column", margin: "25px" }}>
      <Box sx={{ flex: 1 }}>
        <MapContainer
          center={defaultCenter}
          zoom={13}
          style={{ height: "100%", width: "100%"}}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {mylistings.map((listing) => (
            <Marker
              key={listing.id}
              icon={instituteIcon}
              position={listing.location.coordinates}
            >
              <Popup>
                <Typography variant="h6">{listing.name}</Typography>
                <Typography variant="body2">{listing.description}</Typography>
                <img
                  src={listing.image}
                  alt={listing.name}
                  style={{ width: "100%"}}
                />
        
                <Box sx={{ display: "flex", alignItems: "center", mt: 1, gap: 0.5 }}>
                  <LocationOnOutlinedIcon sx={{ fontSize: 20, color: "black" }} />
                  <Typography variant="body2" sx={{ fontSize: "0.75rem", color: "black" }}>
                    {listing.division}
                  </Typography>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", mt: 1, gap: 0.5 }}>
                  {listing.listing_type.map((type, index) => (
                    <Chip 
                      key={index}
                      label={type} 
                      size="small"
                      variant="outlined"
                      sx={{ 
                        fontSize: "0.7rem",
                        height: 24
                      }} 
                    />
                  ))}
                </Box>                  
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </Box>
    </Box>
  );
}

export default EngagementMap;