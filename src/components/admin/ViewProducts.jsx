import React from "react";

function ViewProducts() {
  return (
    <>
      {/* Data in Table */}
      <div className="col-lg-7 mt-5">
        <table className="table">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">FirstName</th>
              <th scope="col">LastName</th>
              <th scope="col">Email</th>
              <th scope="col">Mobile</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {newData.map((student, i) => {
              return (
                <tr>
                  <th scope="row">{i + 1}</th>
                  <td>{student.name}</td>
                  <td>{student.surname}</td>
                  <td>{student.email}</td>
                  <td>{student.mobile}</td>
                  <td>
                    <button
                      onClick={() => handleUpdate(student.id)}
                      className="btn btn-primary m-1"
                    >
                      <i className="fa-solid fa-pencil">Update</i>
                    </button>
                    <button
                      onClick={() => handleDelete(student.id)}
                      className="btn btn-danger"
                    >
                      <i className="fa-solid fa-trash">Delete</i>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default ViewProducts;
