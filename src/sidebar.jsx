import React, { useState } from "react";
import Card from "./pages/Dashbord-card";
import Todays from "./components/Todays";
import Followups from "./components/Follow ups";
import OPD from "./components/OPD";
import History from "./components/History";
import Patients from "./pages/Pateints";
import Pateintsdata from "./components/Pateints-data";

const Sidebar = () => {
  const [activeBtn, setActiveBtn] = useState("dashboard");
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Todays");
  const isPatientsSectionActive =
    activeBtn === "patients" || activeBtn === "patientsdata";

  const menuItems = ["Today’s app", "Follow ups", "OPD", "History"];
  const selectedAppointment = menuItems[activeItem];

  const handleAppointments = (e) => {
    e.stopPropagation();
    setActiveBtn("appointments");
    setIsOpen((prev) => !prev);
    if (activeBtn !== "appointments") {
      setActiveItem(0);
    }
  };

  return (


<div className="flex">


    <div className="w-74 h-screen bg-[#F5F6F8] fixed  ">
      <h1 className=" h-96 font-bold text-[2rem] relative top-5.5 left-27.5">
        {" "}
        LOGO
      </h1>

      <div className="editpro bg-white h-[17.313rem] rounded-lg  relative bottom-70 w-56 left-10 ">
        <img
          className="relative left-17"
          src="/assetes/profile circle.png"
          alt=""
        />

        <div className="relative top-5">
          <h1 className="font-bold text-center">Dr. Name</h1>
          <h3 className="font-normal text-[#8A7B7B] text-center">
            Education Specification
          </h3>

          <div className="editpro1 border w-50 rounded-full relative flex  top-4 left-3  border-[#7FB53D] h-10  ">
            <img  className="imgeditpro1"  src="public/assetes/Pen Nib.png" alt="" />
            <p className=" font-normal text-center top-2 relative  text-[#7FB53D] p-10">
              Edit profile
            </p>
          </div>
        </div>
      </div>

      <div className="container1 bg-white h-[17.313rem] rounded-lg  relative bottom-60 w-56 left-10 ">
        {/* Dashboard */}
        <div
          className={`title ${activeBtn === "dashboard" ? "active-nav" : ""}`}
        >
          <div
            className={`btn ${activeBtn === "dashboard" ? "toogle" : ""}`}
            onClick={() => {
              setActiveBtn("dashboard");
              setIsOpen(false);
            }}
          ></div>

          <img
            src={
              activeBtn === "dashboard"
              ? "public/assetes/Home.png"
                : "public/assetes/Home (1).png"
            }
            alt=""
          />

          <p
            className={`p ${activeBtn === "dashboard" ? "toogle1" : ""}`}
            onClick={() => {
              setActiveBtn("dashboard");
              setIsOpen(false);
            }}
          >
            Dashboard
          </p>
        </div>

        {/* Appointments */}
        <div>
          <div
            className={`title ${activeBtn === "appointments" ? "active-nav" : ""}`}
            onClick={handleAppointments}
            >
            <div
              className={`btn ${activeBtn === "appointments" ? "toogle" : ""}`}
              ></div>

            <img
              src={
                activeBtn === "appointments"
                ? "public/assetes/Edit.png"
                : "public/assetes/Edit (1).png"
              }
              alt="Edit"
              />

            <p className={`${activeBtn === "appointments" ? "toogle1" : ""}`}>
              Appointments
            </p>

            {isOpen && <span>⌄</span>}
          </div>

          {/* ✅ MOVE UL HERE (outside title) */}
          {isOpen && (
            <ul className="list  ml-8 mt-2">
              {menuItems.map((item, index) => (
                <li
                key={index}
                className={activeItem === index ? "active" : ""}
                onClick={() => setActiveItem(index)}
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Patients */}
        <div
          className={`title ${isPatientsSectionActive ? "active-nav" : ""}`} 
        >
          <div
            className={`btn ${isPatientsSectionActive ? "toogle" : ""}`}
            onClick={() => {
              setActiveBtn("patients");
              setIsOpen(false);
            }}
          ></div>
          <img
            src={
              isPatientsSectionActive
              ? "public/assetes/Customer (1).png"
              : "public/assetes/Customer.png"
            }
            alt="Customer"
            style={{ width: "20px", height: "20px" }}
            />{" "}
          
          <p
            className={`p ${isPatientsSectionActive ? "toogle1" : ""}`}
            onClick={() => {
              setActiveBtn("patients");
              setIsOpen(false);
            }}
            >Patients</p>
        </div>
      </div>
    </div>













 {/* 🟢 RIGHT SIDE CONTENT */}
      <div className="ml-10 p-5 w-full">

        {activeBtn === "dashboard" && <Card />}
        {activeBtn === "patients" && <Patients  setActiveBtn= {setActiveBtn} setIsOpen={false}/>}
        {activeBtn === "patientsdata" && <Pateintsdata   setActiveBtn= {setActiveBtn} />}

             {activeBtn === "appointments" && activeItem === 0 && <Todays />}
             {activeBtn === "appointments" && activeItem === 1 && <Followups />}
             {activeBtn === "appointments" && activeItem === 2 && <OPD />}
             {activeBtn === "appointments" && activeItem === 3 && <History />}

        










</div>




</div>









  );
};

export default Sidebar;
