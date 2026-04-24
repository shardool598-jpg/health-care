import React, { useState } from "react";

const Pateintsdata = (props) => {


  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("No");

  const options = ["No", "7 Days", "15 Days"];


  return (














    
    <div className="position5 ">












<div className="search5">


<img src="public/assetes/Search.png" alt="" />



      </div>


      <div className="filter5">



<img src="public/assetes/Filter.png" alt="" />


      </div>

























      <div className="h1con flex">
        <h1
          className="text-[#A29E9E] font-bold cursor-pointer text--[20px]"
          onClick={() => {
            props.setActiveBtn("patients");
          }}
        >
          Patients &gt;{" "}
        </h1>{" "}
        <h1
          className="text-[#A29E9E] font-bold cursor-pointer text--[20px]"
          onClick={() => {
            props.setActiveBtn("patients");
          }}
        >
          {" "}
          Patient Data &gt;
        </h1>{" "}
        <p className="font-bold text--[20px]">Sherya Mehta</p>
      </div>

      <h1 className="font-semibold text-2xl h1con2  ">Patient Overview</h1>

      <div className="overview flex">
        <div className="overview1">
          <h1 className="text-[24px] font-semibold">Shreya Mehta</h1>

          <p className="text-[#A8A2A2]">Shreyamehta@gamil.com</p>

          <div className="editpro2 border  rounded-full relative flex  top-4 left-3  border-[#7FB53D] h-10  ">
            <img
              className="imgeditpro2"
              src="public/assetes/Pen Nib.png"
              alt=""
            />
            <p className=" font-normal text-center top-2 relative  text-[#7FB53D] p-10">
              Edit profile
            </p>
          </div>

          <div class="vertical-line"></div>
        </div>

        <div className="overview2">
          <div className="age">
            <h1 className="text-[#A8A2A2]">Age </h1>
            <h1 className="text-[20px]">25years</h1>
          </div>
          <div className="Height">
            <h1 className="text-[#A8A2A2]">Height</h1>{" "}
            <h1 className="text-[20px]">5’5ft</h1>
          </div>
          <div className="Weight">
            {" "}
            <h1 className="text-[#A8A2A2]">Weight</h1>{" "}
            <h1 className="text-[20px]">50 Kg</h1>
          </div>
          <div className="Contact">
            <h1 className="text-[#A8A2A2]">Contact</h1>{" "}
            <h1 className="text-[20px]">123456789</h1>{" "}
          </div>
        </div>
      </div>









<h1 className="h1con3  font-semibold text-2xl">Health Details</h1>









<div className="healthoverview">

<div className="healthoverview1">



<div className="one">


<h1 className="h1over  text-center align-middle">Skin</h1>

<h1 className="text-[20px] text-center align-middle">Dry</h1>



  
</div>


<div className="two">

<h1  className="h1over text-center  align-middle">Hunger</h1>

<h1 className="text-[20px] text-center align-middle">Moderate</h1>



</div>


<div className="three">


<h1  className="h1over text-center align-middle">Temperature</h1>


<h1 className="text-[20px] text-center align-middle">98.6°F</h1>


</div>


<div className="four">


<h1  className="h1over text-center align-middle">Blood Pressure</h1>


<h1 className="text-[20px] text-center align-middle ">120/80 mmHg</h1>

</div>


<div className="five ">


<h1  className="h1over text-center align-middle">Sleep Schedule</h1>

<h1 className="text-[20px] text-center align-middle">7–8 hrs/day</h1>


</div>



<div className="six">


<h1  className="h1over text-center align-middle">Digestion</h1>


<h1 className="text-[20px] text-center align-middle">Normal</h1>

</div>




<div className="seven">



<h1  className="h1over text-center align-middle"> Joints</h1>


<h1 className="text-[20px] text-center align-middle">Normal</h1>
</div>





















</div>















</div>















<h1 className="h1con4 font-semibold text-2xl">Generated Report</h1>





<p className="poverviewptag" >Based on recorded vitals and observations, the patient’s overall health condition appears stable. No critical indicators detected.</p>




<div className="report">




<p className="preport">The patient’s vital signs are within normal limits.Body temperature and blood pressure are stable.Sleep duration is adequate, and digestion appears normal.No critical concerns detected at this time.Routine monitoring and healthy lifestyle maintenance are recommended.</p>





</div>










<div className="dotgreen" style={styles.wrapper}>
      
      {/* Header */}
      <div style={styles.header}>
        <span style={styles.greenDot}></span>
        <span style={styles.title}>Approve Treatment</span>
      </div>

      {/* Card */}
      <div style={styles.card}>
        <div style={styles.label}>Follow up?</div>
        <hr style={styles.hr} />

        {["No", "7 Days", "15 Days"].map((option) => (
          <label key={option} style={styles.option}>
            
            {/* Hidden radio */}
            <input
              type="radio"
              name="follow"
              value={option}
              checked={selected === option}
              onChange={(e) => setSelected(e.target.value)}
              style={{ display: "none" }}
            />

            {/* Custom radio */}
            <span
              style={{
                ...styles.radio,
                ...(selected === option && styles.radioActive),
              }}
            ></span>

            {option}
          </label>
        ))}
      </div>
    </div>

<div className="flex modifiy">

<img  className="imgeditpro1"  src="public/assetes/Pen Nib.png" alt="" />

<h1 className="font-extrabold modifiyh1">Modify Treatment</h1>

</div>
  


<div className="bg-[#7FB53D] exportr">





<h1 className="text-amber-50 font-bold">

  Export Report
</h1>







</div>



















    </div>
  );
};

export default Pateintsdata;



const styles = {
  wrapper: {
    fontFamily: "Arial",
    padding: "20px",
    background: "#fff",
    width: "250px",
  },

  header: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "10px",
  },

  greenDot: {
    width: "14px",
    height: "14px",
    backgroundColor: "#6BBF59",
    borderRadius: "50%",
  },

  title: {
    fontWeight: "600",
  },

  card: {
    background: "#eee",
    padding: "12px",
    borderRadius: "10px",
  },

  label: {
    fontSize: "14px",
    marginBottom: "5px",
  },

  hr: {
    border: "none",
    borderTop: "1px solid #aaa",
    marginBottom: "10px",
  },

  option: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    margin: "6px 0",
    cursor: "pointer",
    fontSize: "14px",
  },

  /* radio base */
  radio: {
    width: "14px",
    height: "14px",
    borderRadius: "50%",
    border: "2px solid #666",
    display: "inline-block",
    position: "relative",
  },

  /* selected radio */
  radioActive: {
    borderColor: "black",
    backgroundColor: "black",
  },
};