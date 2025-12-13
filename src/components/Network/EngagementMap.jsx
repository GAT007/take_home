import React, {useState} from "react";
import { Typography, Box, Chip, TextField, FormControl, InputLabel, Select, MenuItem, Button } from "@mui/material";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import mylistings from "../../data/dummydata.js";
import instituteIconPng from "/assets/institute_map.png";
import {Icon} from "leaflet";
import "leaflet/dist/leaflet.css";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import SearchIcon from '@mui/icons-material/Search';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

function EngagementMap() {
  const defaultCenter = [33.753746, -84.38633];
  const instituteIcon = new Icon({
          iconUrl: instituteIconPng,
          iconSize: [60, 60]
      });
  
  const getStateLocationFromDivision = (division) => {
    if (!division) return "";
    const parts = division.split(", ");
    return parts[parts.length - 1]?.trim();
  };

  const stateLocations = [...new Set(
  mylistings
    .map((listing) => getStateLocationFromDivision(listing.division))
    .filter((stateLocation) => stateLocation !== "")
  )].sort(); 
  const listingTypes = [
    "Sustainability",
    "Urban Resilience",
    "Local Business",
    "Economic Growth",
    "Child Welfare",
    "Social Support Systems",
    "Community Development",
    "Education",
    "Lifelong Learning",
    "Entrepreneurship",
    "Workforce Development",
    "Sustainable Growth"
  ];

  const [searchQuery, setSearchQuery] = useState("");
  const [stateLocationFilter, setStateLocationFilter] = useState("");
  const [listingTypeFilter, setListingTypeFilter] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const filteredListings = mylistings.filter((listing) => {
    const matchesSearch = listing.name.toLowerCase().includes(searchQuery.toLowerCase());
    const listingStateLocation = getStateLocationFromDivision(listing.division);
    const matchesStateLocation = stateLocationFilter === "" || listingStateLocation === stateLocationFilter;
    const matchesType = listingTypeFilter === "" || listing.listing_type.includes(listingTypeFilter);
    const matchesFavorites = !showFavoritesOnly || favorites.includes(listing.id);
    return matchesSearch && matchesStateLocation && matchesType && matchesFavorites;
  }  );
  
  const toggleFavorite = (listingId) => {
  setFavorites((prev) =>
    prev.includes(listingId)
      ? prev.filter((id) => id !== listingId)
      : [...prev, listingId]
  );
  };

  return (
    <Box sx={{ height: "100vh", display: "flex", flexDirection: "column", margin: "25px" }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 400, mb: 1, color: "#EAAA00"}}>
          Engagement Map
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 2 }}>
          Explore organizations and initiatives to find your next collaborator! Click on a marker to learn more.
        </Typography>

      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
        <TextField
          placeholder="Search partners"
          variant="outlined"
          size="small"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ width: 300 }}
          InputProps={{
            startAdornment: (
              <SearchIcon sx={{ color: 'gray' }} />
            ),
          }}
        />

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>State</InputLabel>
          <Select
            value={stateLocationFilter}
            label="StateLocation"
            onChange={(e) => setStateLocationFilter(e.target.value)}
          >
            <MenuItem value="">All States</MenuItem>
            {stateLocations.map((stateLocation) => (
              <MenuItem key={stateLocation} value={stateLocation}>{stateLocation}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Listing Type</InputLabel>
          <Select
            value={listingTypeFilter}
            label="Listing Type"
            onChange={(e) => setListingTypeFilter(e.target.value)}
          >
            <MenuItem value="">All Types</MenuItem>
            {listingTypes.map((type) => (
              <MenuItem key={type} value={type}>{type}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <Button
          variant={showFavoritesOnly ? "contained" : "outlined"}
          size="small"
          onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
          startIcon={showFavoritesOnly ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          sx={{ 
            minWidth: 150,
            textTransform: 'none',
            color: showFavoritesOnly ? 'white' : 'gray',
            backgroundColor: showFavoritesOnly ? 'red' : 'transparent',
            borderColor: showFavoritesOnly ? 'red' : 'gray',
            '&:hover': {
              backgroundColor: showFavoritesOnly ? 'darkred' : 'rgba(0, 0, 0, 0.1)',
              borderColor: showFavoritesOnly ? 'red' : 'gray'
            }
          }}
        >
          {showFavoritesOnly ? `Favorites (${favorites.length})` : 'Show Favorites'}
        </Button>


      </Box>
      </Box>
      
      <Box sx={{ flex: 1 }}>
        <MapContainer
          center={defaultCenter}
          zoom={13}
          style={{ height: "100%", width: "100%"}}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {filteredListings.map((listing) => (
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

                <Box sx={{ display: 'flex', alignItems: 'center', mt: 1.5 }}>
                  <Box
                    onClick={() => toggleFavorite(listing.id)}
                    sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      cursor: 'pointer',
                      gap: 0.5
                    }}
                  >
                    {favorites.includes(listing.id) ? (
                      <FavoriteIcon sx={{ fontSize: 20, color: 'red' }} />
                    ) : (
                      <FavoriteBorderIcon sx={{ fontSize: 20, color: 'gray' }} />
                    )}
                    <Typography variant="body2" sx={{ fontSize: '0.75rem' }}>
                      {favorites.includes(listing.id) ? 'Added to Favorites' : 'Add to favorites'}
                    </Typography>
                  </Box>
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