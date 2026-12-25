const authModel = require("../model/auth.model");
const { hashPassword, comparePassword } = require("../lib/bcrypt");
const sendMail = require("../lib/nodemailer");
const { signToken, verifyToken } = require("../lib/jwt");
const { trace } = require("../routes/auth.routes");


const registerController = async (req, res) => {
  try {
    let data = req.body;

    console.log(data);
    const hashedPassword = await hashPassword(data.password);

    console.log(hashedPassword);

    data = {
      ...data,
      password: hashedPassword,
    };

    const emailExists = await authModel.findOne({
      where: { email: data.email },
    });

    if (emailExists) {
      throw new Error("Account with this account already exist");
    }

    const result = await authModel.create(data);

    let payload = {
      id: result.id,
      email: result.email,
      name: result.name,
      type: "verify"
    };
    const token = signToken(payload, "15m");

    await sendMail({
      to: data.email,
      subject: "Welcome to backend",
      html: `<h1> Welcome </h1> user <p>You are registered successfully 
      </p> <br/> <a href=http://localhost:9000/auth/verify?token=${token}> Click </a>`,
    });

    res.status(201).json({
      message: "Account Registered Successfully",
      data: result,
      token: token,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

const verifyUserController = async (req, res) => {
  try {
    const token = req.query.token;

    console.log(token);

    const verifiedToken = verifyToken(token);

    if (verifiedToken.type !== "verify") {
      throw new Error("Invalid Token");
    }

    console.log(verifiedToken);

    const result = await authModel.update(
      { isVerified: true },
      { where: { id: verifiedToken.id } },
    );

    res.status(200).json({
      message: "User verified successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error verifying token",
      error: error.message,
    });
  }
};

const loginController = async (req, res) => {
  try {
    const data = req.body;
    const emailExists = await authModel.findOne({
      where: { email: data.email },
    });

    if (!emailExists) {
      const error =  new Error("Invalid Credintials");
      error.statusCode = 401;
      throw error;
    }

    const isValidPassword = await comparePassword(
      data.password,
      emailExists.password,
    );
    if (!isValidPassword) {
      const error = new Error("Invalid Credential");
      error.statusCode = 401;
      throw error;
    }

    const accessPayload = {
      id: emailExists.id,
      email: emailExists.email,
      name: emailExists.name,
      type: "access",
    };
    const refreshPayload = {
      id: emailExists.id,
      email: emailExists.email,
      name: emailExists.name,
      type: "refresh",
    };
    const accessToken = signToken(accessPayload, "10m");
    const refreshToken = signToken(refreshPayload, "30d");

    res.status(200).json({
      message: "User logged in successfully",
      accessToken: accessToken,
      refreshToken: refreshToken,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message,
    });
  }
};

const resendCodeController = async (req, res) => {
  try {
    const email = req.body.email;
    const result = await authModel.findOne({ email });

    let payload = {
      id: result.id,
      name: result.name,
      email: result.email,
    };

    const token = await signToken(payload);

    await sendMail({
      to: email,
      subject: "Resend Code",
      html: `<h1> Welcome </h1> user <p>You are registered successfully </p> <br/> <a href=http://localhost:9000/auth/verify?token=${token}> Click </a>`,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error resending code",
      error: error.message,
    });
  }
};

const forgetPasswordController = async (req, res) => {
  try {
    const email = req.body.email;
    const isValidUser = await authModel.findOne({ where: { email } });

    if (!isValidUser) {
      throw new Error(
        "Account with this email does not exist. Please register first",
      );
    }

    const payload = {
      id: isValidUser.id,
      email: isValidUser.email,
      name: isValidUser.name,
    };
    const token = signToken(payload);
    await sendMail({
      to: email,
      subject: "Forget Password",
      html: `<h1>You Reset Password URL: </h1> <br/> <a href=http://localhost:9000/auth/resetPassword?token=${token}>Reset Password</a>`,
    });

    res.status(200).json({
      message: " your email been reset successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error sending forget password email",
      error: error.message,
    });
  }
};

const resetPassword = async (req, res) => {
  try {
    const token = req.query.token;
    const password = req.body.password;

    const isValidToken = await verifyToken(token);

    if (!isValidToken) {
      throw new Error("Invalid Token");
    }

    const hashedPassword = await hashPassword(password);

    const result = await authModel.update(
      { password: hashedPassword },
      {
        where: {
          id: isValidToken.id,
        },
      },
    );

    res.status(200).json({
      message: "Password Reset Successfully",
    });
  } catch (error) {
    res.status(500).json({
      messsage: " Internal Server error",
      error: error.message,
    });
  }
};

const updatePasswordController = async (req, res) => {
  try {
    const data = req.body;

    const id = req.id;

    const user = await authModel.findByPk(id);

    const compare = await comparePassword(data.oldPassword, user.password);

    if (!compare) {
      throw new Error("Old password is incorrect");
    }
    

    const hashedPassword = await hashPassword(data.newPassword);

    const result = await authModel.update(
      { password: hashedPassword },
      { where: { id: id } },
    );

    res.status(200).json({
      message: "Password updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};


const refreshTokenController = async (req, res) => {
  try {
    const Token = req.body.refreshToken

    const isValidToken = verifyToken(refreshToken)

    if(!isValidToken) {
      throw new Error("Invalid Token");
    }

    if(isValidToken.type !== "refresh") {
      throw new Error("Invalid refresh token")
    }

    let accessPayload = {
      id: isValidToken.id,
      name: isValidToken.name,
      email: isValidToken.email,
      type: "refresh",
    };

    let refreshPayload = {
      id: isValidToken.id,
      name: isValidToken.name,
      email: isValidToken.email,
      type: isValidToken.type,
    };

    const accessToken = signToken(accessToken, "15m")
    const refreshToken = signToken(refreshToken, "30d")
    res.status(200).json({
      message: "Token refreshed",
      accessToken: accessToken,
      refreshToken: refreshToken,
    })

  } catch (error) {
    res.status(500).json({
      message: "Internal server Error",
      error: error.message,
    })
  }
}

const deleteUserController = async (req,res) => {
  try {
    const id = req.id

    const result = await authModel.destroy({
      where: {id:id},
    })

    res.status(200).json({
      message: "User deleted successfully",
      error: error.message,
    })
  } catch (error) {    
    res.status(500).json({
      message: "User not deleted",
      error: error.message
    })
  }
}

module.exports = {
  registerController,
  loginController,
  verifyUserController,
  resendCodeController,
  forgetPasswordController,
  resetPassword,
  updatePasswordController,
  refreshTokenController,
  deleteUserController
};
