const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")

const app=express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://ananya_2004:Anyamongo@ac-owpbjf1-shard-00-00.9qx1pdq.mongodb.net:27017,ac-owpbjf1-shard-00-01.9qx1pdq.mongodb.net:27017,ac-owpbjf1-shard-00-02.9qx1pdq.mongodb.net:27017/gymdb?ssl=true&replicaSet=atlas-3dap86-shard-0&authSource=admin&appName=Cluster0").then(

    () => {


console.log("mongodb connected")

    }


).catch(

(error) => {

        console.log(error)

}

)


const Mem=mongoose.model("Mems",new mongoose.Schema(

    {


member_id: String,
member_name: String,
age: String,
gender: String,
phone_number: String,
email: String,
membership_type: String,
joining_date: String,
expiry_date: String,
locker_number: String

    }
 ))

    app.post("/view-mems", async (req,res) => {


        const mems=await Mem.find()

        res.json(mems)
    }
    )

    app.post("/add-mem" , async (req,res) => {

        await Mem.create(req.body)
        res.json({"Status":"Success"})

    }) 


app.post("/search-mem", async (req, res) => {

    try {

        const mems = await Mem.find({

            $or: [

                { member_id: req.body.search },

                {
                    member_name: {
                        $regex: req.body.search,
                        $options: "i"
                    }
                }

            ]

        });

        res.json(mems);

    } catch (error) {

        res.json(error);

    }

});

app.post("/delete-mem", async (req, res) => {

    try {

        const result = await Mem.deleteOne({
            member_id: req.body.member_id
        });

        console.log(result);

        res.json(result);

    } catch (error) {

        console.log(error);
        res.json(error);

    }

});


app.post("/update-mem", async (req, res) => {

    try {

        const result = await Mem.updateOne(

            { member_id: req.body.member_id },

            {
                $set: {
                    member_name: req.body.member_name,
                    age: req.body.age,
                    gender: req.body.gender,
                    phone_number: req.body.phone_number,
                    email: req.body.email,
                    membership_type: req.body.membership_type,
                    joining_date: req.body.joining_date,
                    expiry_date: req.body.expiry_date,
                    locker_number: req.body.locker_number
                }
            }

        );

        res.json({
            Status: "Updated Successfully",
            result
        });

    } catch (error) {

        res.json(error);

    }

});



const Work=mongoose.model("Works",new mongoose.Schema(

    {


workout_id: String,
workout_name: String,
workout_type: String,
trainer_name: String,
duration: String,
difficulty_level: String,
target_muscle_group: String,
calories_burn_estimate: String,
equipment_required: String

    }
 ))

    app.post("/view-workout", async (req,res) => {


        const work=await Work.find()

        res.json(work)
    }
    )

    app.post("/add-workout" , async (req,res) => {

        await Work.create(req.body)
        res.json({"Status":"Success"})

    }) 


app.post("/search-workout", async (req, res) => {

    try {

        const work = await Work.find({

            $or: [

                { workout_id: req.body.search },

                {
                    workout_name: {
                        $regex: req.body.search,
                        $options: "i"
                    }
                }

            ]

        });

        res.json(work);

    } catch (error) {

        res.json(error);

    }

});


app.post("/delete-workout", async (req, res) => {

    try {

        const result = await Work.deleteOne({

            workout_id: req.body.workout_id

        });

        res.json(result);

    } catch (error) {

        res.json(error);

    }

});


app.post("/update-workout", async (req, res) => {

    try {

        const result = await Work.updateOne(

            { workout_id: req.body.workout_id },

            {
                $set: {
                    workout_name: req.body.workout_name,
                    workout_type: req.body.workout_type,
                    trainer_name: req.body.trainer_name,
                    duration: req.body.duration,
                    difficulty_level: req.body.difficulty_level,
                    target_muscle_group: req.body.target_muscle_group,
                    calories_burn_estimate: req.body.calories_burn_estimate,
                    equipment_required: req.body.equipment_required
                }
            }

        );

        res.json({
            Status: "Updated Successfully",
            result
        });

    } catch (error) {

        res.json(error);

    }

});

    const Trainer=mongoose.model("Trainers",new mongoose.Schema(

    {


trainer_id: String,
trainer_name: String,
age: String,
gender: String,
phone_number: String,
email: String,
specialization: String,
experience: String,
salary: String,
shift_timing: String

    }
 ))

    app.post("/view-trainer", async (req,res) => {


        const trainer=await Trainer.find()

        res.json(trainer)
    }
    )

    app.post("/add-trainer" , async (req,res) => {

        await Trainer.create(req.body)
        res.json({"Status":"Success"})

    }) 


app.post("/search-trainer", async (req, res) => {

    try {

        const trainer = await Trainer.find({

            $or: [

                { trainer_id: req.body.search },

                {
                    trainer_name: {
                        $regex: req.body.search,
                        $options: "i"
                    }
                }

            ]

        });

        res.json(trainer);

    } catch (error) {

        res.json(error);

    }

});


app.post("/delete-trainer", async (req, res) => {

    try {

        const result = await Trainer.deleteOne({

            trainer_id: req.body.trainer_id

        });

        res.json(result);

    } catch (error) {

        res.json(error);

    }

});

app.post("/update-trainer", async (req, res) => {

    try {

        const result = await Trainer.updateOne(

            { trainer_id: req.body.trainer_id },

            {
                $set: {
                    trainer_name: req.body.trainer_name,
                    age: req.body.age,
                    gender: req.body.gender,
                    phone_number: req.body.phone_number,
                    email: req.body.email,
                    specialization: req.body.specialization,
                    experience: req.body.experience,
                    salary: req.body.salary,
                    shift_timing: req.body.shift_timing
                }
            }

        );

        res.json({
            Status: "Updated Successfully",
            result
        });

    } catch (error) {

        res.json(error);

    }

});

    app.listen(3000, () => {

        console.log("server started")


    })