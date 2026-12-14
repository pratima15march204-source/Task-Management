import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

function EditTask() {

    const navigate = useNavigate();
    const { id } = useParams();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        status: "",
        priority: "",
        dueDate: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Get Single Task
    const getTask = async () => {

        try {

            const response = await api.get(`/task/get-task/${id}`);

            setFormData(response.data.task);

        } catch (error) {

            console.log(error.response?.data?.message);

        }

    };

    // Update Task
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await api.put(`/task/update-task/${id}`, formData);

            alert(response.data.message);

            navigate("/dashboard");

        } catch (error) {

            alert(error.response?.data?.message);

        }

    };

    useEffect(() => {
        getTask();
    }, []);

    return (

        <div className="min-h-screen flex justify-center items-center bg-gray-100">

            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-xl shadow-lg w-500px"
            >

                <h1 className="text-3xl font-bold mb-6">
                    Edit Task
                </h1>

                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full border p-3 rounded mb-4"
                />

                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full border p-3 rounded mb-4"
                />

                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full border p-3 rounded mb-4"
                >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                </select>

                <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className="w-full border p-3 rounded mb-4"
                >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>

                <input
                    type="date"
                    name="dueDate"
                    value={formData.dueDate?.split("T")[0]}
                    onChange={handleChange}
                    className="w-full border p-3 rounded mb-6"
                />

                <button
                    className="w-full bg-blue-600 text-white py-3 rounded"
                >
                    Update Task
                </button>

            </form>

        </div>

    );
}

export default EditTask;