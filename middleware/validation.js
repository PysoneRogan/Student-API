exports.validateStudent = (req, res, next) => {
    const {name, age, email, course} = req.body;

    //Name Validation
    if(!name || typeof name !== 'string' || name.trim() === ''){
        return res.status(400).json({message: "Do enter name and it must be a string"});
    }

    //Age Validation
    if(!age || isNaN(age) || age < 18 || age > 60){
        return res.status(400).json({message: "Age must be a number between 18 and 60"});
    }

    //Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!email || !emailRegex.test(email)){
        return res.status(400).json({message : "Invaild email format"});
    }

    //Course Validation
    if(!course || typeof course !== 'string'){
        return res.status(400).json({message : "Do enter course in a string format"});
    }

    //If all valid
    next();
}