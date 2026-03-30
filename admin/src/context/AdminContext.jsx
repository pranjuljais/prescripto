import { createContext, useState } from "react";
import axios from 'axios'
export const AdminContext = createContext();
import { toast} from 'react-toastify'
const AdminContextProvider = (props) => {

    const [token, setToken] = useState(localStorage.getItem('token')?localStorage.getItem('token'):'');
const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const [doctors, setDoctors] = useState([])
      const [appointments, setAppointments] = useState([]);
      const [dashData, setDashData] = useState(false);
    const getAllDoctors = async () => {
    try {
        const { data } = await axios.post(backendUrl + '/api/admin/all-doctors', {}, {
            headers: {
              atoken:token  
            }
        })
        if (data.success) {
            setDoctors(data.doctors)
        } else {
            toast.error(data.message)
        }
    } catch (error) {
        console.log(error);
        toast.error(error.message)
        
    }
    }
    

const changeAvailablity = async (docId) => {
  try {
    const { data } = await axios.post(
      backendUrl + "/api/admin/change-availablity",
      { docId },
      { headers: { atoken:token} },
    );
    if (data.success) {
      toast.success(data.message);
      getAllDoctors();
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    console.log(error);
    toast.error(error.message);
  }
};

const getAllAppointments = async () => {
  try {
    const { data } = await axios.get(backendUrl + "/api/admin/appointments", {
      headers: { atoken: token },
    });
    if (data.success) {
      setAppointments(data.appointments);
      console.log(data.appointments);
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    console.log(error);
    toast.error(error.message);
  }
};

const cancelAppointment = async (appointmentId) => {
  try {
    const { data } = await axios.post(
      backendUrl + "/api/admin/cancel-appointment",
      { appointmentId },
      { headers: { atoken: token } },
    );
    if (data.success) {
      getAllAppointments();
      toast.success(data.message);
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    console.log(error);
    toast.error(error.message);
  }
};

const getDashData = async () => {
  try {
    const { data } = await axios.get(backendUrl + "/api/admin/dashboard", {
      headers: { atoken: token },
    });
    if (data.success) {
      setDashData(data.dashData);
      console.log(data.dashData);
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    console.log(error);
    toast.error(error.message);
  }
};


    const value = {
      token,
      setToken,
      backendUrl,
      doctors,
      getAllDoctors,
      changeAvailablity,
      appointments,
      setAppointments,
      getAllAppointments,
      cancelAppointment,
      dashData,
      setDashData,
      getDashData,
    };

    return (
        <AdminContext.Provider value={value}>
            {props.children}
    </AdminContext.Provider>
)

}

export default AdminContextProvider