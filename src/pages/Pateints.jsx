import React from "react";

const Patients = (props) => {
  return (
    <div className="position4">








<div className="search4">


<img src="public/assetes/Search.png" alt="" />



      </div>


      <div className="filter4">



<img src="public/assetes/Filter.png" alt="" />


      </div>












      

      <h1 className="todays3">Patients Data</h1>

      <div className="table-container">
        <table className="custom-table2">
          <thead className="table-head">
            <tr>
              <th className="table-header-cell1">Sr.No</th>
              <th className="table-header-cell2">Name</th>
              <th className="table-header-cell3">Age</th>
              <th className="table-header-cell">Height</th>
              <th className="table-header-cell">Weight</th>
              <th className="table-header-cell">Contact</th>
            </tr>
          </thead>

          <tbody>
            <tr className="table-row" onClick={() => props.setActiveBtn("patientsdata")}>
              <td className="table-cell1">1</td>
              <td className="table-cell2">Sherya Mehta</td>
              <td className="table-cell3">25 years</td>
              <td className="table-cell">5’5 ft</td>
              <td className="table-cell">58 Kg</td>
              <td className="table-cell">1234567890</td>
            </tr>
            <tr className="table-row">
              <td className="table-cell1">2</td>
              <td className="table-cell2">Sherya Mehta</td>
              <td className="table-cell3">25 years</td>
              <td className="table-cell">5’5 ft</td>
              <td className="table-cell">58 Kg</td>
              <td className="table-cell">1234567890</td>
            </tr>
            <tr className="table-row">
              <td className="table-cell1">3</td>
              <td className="table-cell2">Sherya Mehta</td>
              <td className="table-cell3">25 years</td>
              <td className="table-cell">5’5 ft</td>
              <td className="table-cell">58 Kg</td>
              <td className="table-cell">1234567890</td>
            </tr>
            <tr className="table-row">
              <td className="table-cell1">4</td>
              <td className="table-cell2">Sherya Mehta</td>
              <td className="table-cell3">25 years</td>
              <td className="table-cell">5’5 ft</td>
              <td className="table-cell">58 Kg</td>
              <td className="table-cell">1234567890</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Patients;