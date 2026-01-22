import axios from 'axios'
import React, { useCallback, useEffect, useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useNavigate } from 'react-router';
import Swal from 'sweetalert2';


function Home() {
    const [child, setchild] = useState({
        name: "",
        age: "",
        gender: "",
        weight: "",
        height:"",
        bmi: "",
        userid : ""
    })
    const [addnewchild, setAddnewchild] = useState(false)
    let [istrue, setistrue] = useState(false)
    let [edit , setEdit] = useState(null)
    const [reports, setReports] = useState([])
    const [selectedReport, setSelectedReport] = useState(null)
    const [nutritionList, setNutritionList] = useState()

    let nav = useNavigate()


function handleChange (e) {
        e.preventDefault()
        setchild({...child,[e.target.name]: e.target.value});
    };

    let parent = localStorage.getItem("parentId")
    console.log(parent);
    let parentid = JSON.parse(parent)
    console.log(parentid);
    let childId = {...child, userid:parentid._id}

function Handledaddchild(){
    setAddnewchild(!addnewchild)
    setistrue(false)
}

    function handleSubmit(e) {
        e.preventDefault();
        if(istrue){
            axios.post("http://92.205.109.210:8037/api/updatebyidchild",{id: edit, ...childId})
            .then(res => {
                console.log("Updating the childrens data....", edit);
                setistrue(false)
                setAddnewchild(false)
                setchild(res.data.data)
                handleadd()
            })
        }
        else{
        axios.post("http://92.205.109.210:8037/api/createchild", childId)
            .then(res => {
                console.log("Child Created:", res.data);
                setAddnewchild(true)
                handleadd()
                if (res.data && res.data.data) {
                    setchild(prevChild => ({...prevChild, ...res.data.data}));
    
                }})
            }
        }
    useEffect(() => {
        const heightInMeters = parseFloat(child.height)/100;
        const weightInKg = parseFloat(child.weight);
         if (heightInMeters <= 0 || weightInKg <= 0) {
            return "Invalid input";
        }else if(weightInKg > 0 && heightInMeters >0){
            setchild(child => ({...child, bmi:(weightInKg/ (heightInMeters*heightInMeters)).toFixed(2)}))
        }else{
            setchild(child => ({...child,bmi:""}))
        }
        }, [child?.weight,child?.height]);


    const [addchild , setaddchild] = useState([])    
    const handleadd = useCallback(() => {
        axios.post(`http://92.205.109.210:8037/api/getchild`, { id: parentid._id })
            .then(res => {
                console.log("Getting all data....", res.data);
                localStorage.setItem("childids",JSON.stringify(res.data.data))
                setaddchild(res.data.data);
            })
            .catch(err => console.error("Error fetching children:", err));

    }, [parentid._id]);

    useEffect(()=>{
        handleadd()
    },[])

    function handleupdate(child){
        setchild(child)
        setEdit(child._id)
        setistrue(true)
        setAddnewchild(true)
    }

    
    let childs = localStorage.getItem("childids")
    let childids = JSON.parse(childs)
    console.log(childids);

    async function fetchNutrientsAdvice(childData) {
        console.log(childData);
        
        try {
            const response = await axios.post("http://92.205.109.210:8037/report/getall", { Age:childData.age, 
                Gender:childData.gender, 
                bmiRange:childData.bmi });
 
            console.log("Nutrients Data:", response.data.data);
            let nutr = response.data.data
            setNutritionList(response.data.data)

            Swal.fire({
                title: `${childData.name} Nutrient Intake`,
                html: `
                        <p><b>Category:</b> ${nutr[0].BMICategory}</p>
                        <p><b>Protein:</b> ${nutr[0].Protein}g</p>
                        <p><b>Carbohydrates:</b> ${nutr[0].Carbohydrates}g</p>
                        <p><b>Fats:</b> ${nutr[0].Fat}g</p>
                        <p><b>Fiber:</b> ${nutr[0].Fiber}g</p>
                    `,
                icon: "info",
                confirmButtonText: "OK"
            })    
            return response.data; 
        } catch (err) {
            console.error("Error fetching nutrients:", err);
            return null;
        }
    }
    
    function fetchReportById(reportId) {
        axios.post('http://92.205.109.210:8037/report/getbyid', { id: reportId })
            .then(res => {
                console.log("Report Data:", res.data);
                
                setSelectedReport(res.data.data);
            })
            .catch(err => console.error("Error fetching report:", err));
    }
    
    useEffect(() => {
        // fetchAllReports();
        
    }, []);

   async function handleNutrition(childData){
        console.log(childId,"childid");
        const response = await axios.post("http://92.205.109.210:8037/report/getall", { Age:childData.age, 
            Gender:childData.gender, 
            bmiRange:childData.bmi });

        console.log("Nutrients Data:", response.data.data);
        let nutr = response.data.data
        setNutritionList(response.data.data)

        let childNutritionList = {
            childId:childData._id,
            ...nutr
        }
        nav('/food',{state:childNutritionList}) 
    }
            

    return (
    <div>
<Container className="home-container">
            <div className="header">
                <h2>Child Details </h2>
                <Button className="add-button" onClick={Handledaddchild}>
                    {addnewchild ? "Close" : "Add Child"}
                </Button>
            </div>
        {addnewchild && (
        <form className="add-child-form" onSubmit={handleSubmit}>
        <input className='loginbut' type='text' onChange={handleChange} name='name' value={child.name ||""} placeholder='Child Name' /><br/>
        <input className='loginbut' type='text' onChange={handleChange}  name='age' value={child.age ||""} placeholder='age'/><br/>
        <select className='loginbut' name='gender' value={child.gender || ""} onChange={handleChange}>
            <option value="" disabled>Select Gender</option>
            <option value="Boys">Boy</option>
            <option value="Girls">Girl</option>
        </select><br/>
        <input className='loginbut' type='text' onChange={handleChange}  name='weight' value={child.weight ||""} placeholder='weight'/><br/>
        <input className='loginbut' type='text' onChange={handleChange}  name='height' value={child.height ||""} placeholder='height'/><br/>
        <p>BMI: {child.bmi}</p>
        <button type="submit"> {istrue ? "update" : "submit"}</button>
        
        </form>
        )}

<Row className="child-grid">
                {addchild.length > 0 ? (
                    addchild.map((child, index) => (
                        <Col key={index} xs={12} sm={6} md={4} lg={3}>

                    <Card className="child-card">
                    <Card.Img/>
                    <Card.Body>
                        <Card.Title> name: {child.name}</Card.Title>
                        <Card.Text>
                        <p>Age: {child.age}</p>
                        <p>Gender: {child.gender}</p>
                        <p>Weight: {child.weight} </p>
                        <p>Height: {child.height} </p>
                        <p>BMI: {child.bmi}</p>

                        </Card.Text>
                        <button onClick={() => handleupdate(child)}>Edit</button>
                        <Button variant="primary">Delete</Button>
                        <button onClick={()=>fetchNutrientsAdvice(child)}> Foodlists</button>
                        <Button onClick={()=>handleNutrition(child)}>Add Nutrition</Button>
                    </Card.Body>
                    </Card>
                    </Col>
                    ))
                ) : (
                    <p>No children data available</p>
                )}
            </Row>

            </Container>


    </div>
  )
}

export default Home