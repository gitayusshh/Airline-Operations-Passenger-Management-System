const definitions = {
  flights: { label:'Flights', fields:['flightNumber','departureAirport','arrivalAirport','departureAt','arrivalAt','aircraftNumber','totalSeats','availableSeats','terminal','gate','status'], roles:['Super Admin','Operations Manager'] },
  passengers: { label:'Passengers', fields:['fullName','email','mobile','dateOfBirth','passportNumber','gender','address','emergencyContact','status'], roles:['Super Admin','Customer Service Agent','Operations Manager'] },
  bookings: { label:'Bookings', fields:['pnr','passengerName','passengerEmail','flightNumber','flightId','passengers','seatNumbers','fare','paymentStatus','status'], roles:['Super Admin','Customer Service Agent','Operations Manager','Airport Staff'] },
  seats: { label:'Seats', fields:['flightNumber','seatNumber','class','status','passengerName','pnr'], roles:['Super Admin','Operations Manager','Airport Staff'] },
  checkins: { label:'Check-ins', fields:['pnr','passengerName','flightNumber','seatNumber','boardingGroup','boardingTime','status','identityVerified'], roles:['Super Admin','Airport Staff'] },
  boarding: { label:'Boarding', fields:['pnr','passengerName','flightNumber','gate','boardingGroup','status','boardedAt'], roles:['Super Admin','Airport Staff'] },
  disruptions: { label:'Disruptions', fields:['flightNumber','disruptionType','reason','affectedPassengers','status','resolution'], roles:['Super Admin','Operations Manager'] },
  rebookings: { label:'Rebookings', fields:['originalPnr','newPnr','passengerName','oldFlight','newFlight','status','reason'], roles:['Super Admin','Operations Manager','Customer Service Agent'] },
  baggage: { label:'Baggage', fields:['tagId','pnr','passengerName','weight','type','status','lastLocation','issueType','description'], roles:['Super Admin','Airport Staff','Customer Service Agent'] },
  aircraft: { label:'Aircraft', fields:['registrationNumber','model','capacity','seatConfiguration','availability','maintenanceStatus'], roles:['Super Admin','Operations Manager'] },
  airports: { label:'Airports', fields:['name','code','city','country','terminals','gates','status'], roles:['Super Admin','Operations Manager'] },
  payments: { label:'Payments', fields:['transactionId','pnr','amount','method','status','paymentDate','simulationResult'], roles:['Super Admin','Customer Service Agent'] },
  refunds: { label:'Refunds', fields:['refundId','pnr','amount','reason','status','approvedBy','processedAt'], roles:['Super Admin','Customer Service Agent'] },
  support: { label:'Support Tickets', fields:['ticketId','passengerName','email','category','priority','assignedTo','status','description','resolution','internalNotes'], roles:['Super Admin','Customer Service Agent'] },
  roles: { label:'Roles', fields:['name','description','permissions'], roles:['Super Admin'] }
};
module.exports = definitions;
