const bcrypt = require('bcrypt');
const User = require('../models/User');

const register = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.render('register', { error: 'Email already registered' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const newUser = new User({
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.redirect('/auth/login');
    } catch (error) {
        console.error(error);
        res.render('register', { error: 'Something went wrong, please try again.' });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.render('login', { error: 'Invalid email or password' });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.render('login', { error: 'Invalid email or password' });
        }

        // Set session
        req.session.userId = user._id;

        res.redirect('/dashboard');
    } catch (error) {
        console.error(error);
        res.render('login', { error: 'Something went wrong, please try again.' });
    }
};

const logout = (req, res) => {
    req.session.destroy(err => {
        if (err) {
            console.error(err);
            return res.redirect('/dashboard');
        }
        res.clearCookie('connect.sid');
        res.redirect('/auth/login');
    });
};

// Render methods
const getLoginPage = (req, res) => {
    res.render('login', { error: null });
};

const getRegisterPage = (req, res) => {
    res.render('register', { error: null });
};

module.exports = {
    register,
    login,
    logout,
    getLoginPage,
    getRegisterPage
};
