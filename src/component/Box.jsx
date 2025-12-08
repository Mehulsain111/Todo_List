import React from "react";

export const Box = () => {
  return (
    <div>
      <div className="container2 ">
        <div
          style={{
            backgroundColor: "#0e1b2b",
            borderRadius: "10px",
            margin: "30px",
            padding: "20px",
            fontFamily: "sans-serif",
          }}
          className="row text-center text-light "
        >
          <div
            style={{ borderRadius: "16px" }}
            className="col-md-5 m-auto bg-black  p-0 border border-white"
          >
            <div className=" border-bottom border-white   ">
              <p className=" py-2 m-0 ">Bonus valid balance</p>
              <h2 className="fw-bolder  p-0">₹322.00</h2>
            </div>
            <div
              style={{
                backgroundColor: "rgb(0, 0, 0)",
                borderRadius: " 0px 0px 20px 20px",
              }}
              className=" item-bottom"
            >
              <p className=" py-2 m-0 ">Rent Playstation</p>
            </div>
          </div>
          <div className="col-md-5 item">
            <div className="my-4">
              <input
                className="rounded  border none"
                type="text"
                placeholder="Enter amount"
              />
            </div>
            <div className=" py-1">
              <button className="btn btn-primary my-1">Recharge wallet</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
