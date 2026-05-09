import React from 'react'

const Cusbills = ({ billNo,
  customerName,
  setCustomerName,
  address,
  setAddress }) => {
  return (
    <div><div style={{ display: "flex", justifyContent: "space-between" }}>
  <div>
    <input
      placeholder="Name"
      value={customerName}
      onChange={(e) => setCustomerName(e.target.value)}
    /><br /><br />
    <input
      placeholder="Address"
      value={address}
      onChange={(e) => setAddress(e.target.value)}
    />
  </div>

  <div>
    <input
          type="date"
          defaultValue={new Date().toISOString().split("T")[0]}/><br /><br />
    <input value={billNo} readOnly
    style={{width:"120px"}} />
  </div>
</div></div>
  )
}

export default Cusbills;