

export const globalErrorHandle = (err , req , res , next )=>{
    let statusCode = 500;
    let message = `Something went wrong!`;

    res.status(statusCode).json({
        success : false,
        message,
        err,
        stack : process.env.NODE_ENV === 'development' ? err.stack : null
    })
}