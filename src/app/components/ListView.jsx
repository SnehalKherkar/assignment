'use client'
import React from 'react'
import { Grid, Card, CardContent, Typography, CardMedia, Button } from '@mui/material'

export default function ListView({ properties = [], onViewDetails = ()=>{} }) {
  if(!properties.length) return <Typography>No properties found.</Typography>

  return (
    <Grid container spacing={2}>
      {properties.map(p => (
        <Grid item xs={12} sm={6} md={4} key={p._id}>
          <Card>
            {p.images && p.images[0] && <CardMedia component="img" height="160" image={p.images[0]} alt={p.title} />}
            <CardContent>
              <Typography variant="h6">{p.title}</Typography>
              <Typography variant="body2" color="text.secondary">{p.locality}, {p.city}</Typography>
              <Typography sx={{ mt:1, fontWeight:700 }}>₹{Number(p.price).toLocaleString()}</Typography>
              <Typography variant="caption">{p.area} sq ft • {p.type} • {p.saleMode}</Typography>
              <div style={{ marginTop:8 }}>
                <Button size="small" variant="outlined" onClick={()=>onViewDetails(p)}>View</Button>
              </div>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}
