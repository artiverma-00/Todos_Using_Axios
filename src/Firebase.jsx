
import axios from './Axios';

function Firebase() {
  const newStudent = {
    name: "Arti",
    age: 22,
    hobby: "coding",
    course: "MERN"
  };
  
  axios.post("/students.json", newStudent)
    .then((response) => {
      console.log("Student added successfully:", response.data);
    });

  
}
export default Firebase;