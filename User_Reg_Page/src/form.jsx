import "./form.css"

function FormComponent()
{
   function handleFName(e)
   {
       let Fnamed=document.getElementById("firstname").innerHTML=e.target.value;
        console.log(Fnamed);
   }

    function handleLName(e)
   {
        let Lnamed=document.getElementById("lastname").innerHTML=e.target.value;
        console.log(Lnamed);
   }

    function handleDOB(e)
   {
        let DOBd=document.getElementById("DOB").innerHTML=e.target.value;
        console.log(DOB);
   }

    function handlePNUM(e)
   {
        let PnumD=document.getElementById("Pnum").innerHTML=e.target.value;
        console.log(PnumD);
   }

    function handleWnum(e)
   {
        let WnumD=document.getElementById("Wnum").innerHTML=e.target.value;
        console.log(WnumD);
   }

   function handleCity(e)
   {
        let CityD=document.getElementById("cityname").innerHTML=e.target.value;
        console.log(CityD);
   }

   function handleusername(e)
   {
        let usrD=document.getElementById("usrname").innerHTML=e.target.value;
        console.log(usrD);
   }

   function handlePassword(e)
   {
        let passD=document.getElementById("password").innerHTML=e.target.value;
        console.log(passD);
   }

   function handleSubmit(e)
   {
    console.log("form submitted succesfully");
      console.log(e.target.value);
      e.preventDefault();
   }
    return (
        <>
        <div className="formcontainer">
            <h2 className="heading">Fill The Details For The Registration</h2>
           <div className="formcomponent" >
            <form action="" onSubmit={handleSubmit}>
             First Name : <input type="text" placeholder="Enter the first name " onChange={handleFName} />
            <br /><br />
            Last Name : <input type="text" placeholder="Enter last name " onChange={handleLName}/>
            <br /><br />
            Date of Birth : <input type="date"  placeholder="enter your date of birth" onChange={handleDOB}/>
            <br /><br />
            Phone Number : <input type="tel" maxLength="10" pattern="[0-9]{10}" placeholder="enter your phone number" onChange={handlePNUM}/>
            <br /><br />
            whatsapp number : <input type="tel" maxLength="10" pattern="[0-9]{10}" placeholder="whatsapp number" onChange={handleWnum}/>
            <br /><br />
            Select City : <select name="" id="" onChange={handleCity}>
                <option value="">select your city</option>
                <option value="pune">pune</option>
                <option value="mumbai">mumbai</option>
                <option value="delhi">delhi</option>
                <option value="beglre">benglore</option>
                <option value="hydrabad">hydrabad</option>
                <option value="wagholi">wagholi</option>
                <option value="parbhani">parbhani</option>
            </select>
            <br /><br />
            Username : <input type="text" placeholder="enter Username" onChange={handleusername} required/>
            <br /><br />
            Password : <input type="password" placeholder="enter password" onChange={handlePassword} required/>
            <br /><br />
            <button type="submit">click me </button>
           </form>
           </div>
        </div>
        <div className="detailscontainer">
            <div className="details">
            <h2 className="heading" >registration details</h2>
            <span><b>first name : </b></span><p id="firstname"></p>
            <hr />
            <b>Last Name : </b><p id="lastname"></p>
            <hr />
            <b>Date of Birth : </b><p id="DOB"></p>
            <hr />
            <b>Phone NUmber : </b><p id="Pnum"></p>
            <hr />
            <b>Whatsapp Number : </b><p id="Wnum"></p>
            <hr />
            <b>City Name : </b><p id="cityname"></p>
            <hr />
            <b>User Name : </b><p id="usrname"></p>
            <hr />
            <b>Password : </b><p id="password"></p>
            <hr />
            </div>
        </div>
        </>
    )
}

export default FormComponent