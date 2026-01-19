const Item = require('../models/Item');

// Dashboard - Shows recent lost items
const getDashboard = async (req, res) => {
    try {
        // Fetch recent lost items (limit 5 for example)
        const recentLostItems = await Item.find({ status: 'lost' })
            .sort({ createdAt: -1 })
            .limit(5);

        res.render('dashboard', {
            recentLostItems,
            path: '/dashboard'
        });
    } catch (error) {
        console.error(error);
        res.render('dashboard', {
            recentLostItems: [],
            path: '/dashboard',
            error: 'Failed to load items'
        });
    }
};

const getReportLostPage = (req, res) => {
    res.render('lost', { path: '/lost' });
};

const reportLostItem = async (req, res) => {
    try {
        const { name, branch, rollno, place, category, otherCategory, description } = req.body;

        // Basic validation
        if (!name || !place || !category) {
            return res.render('lost', { error: 'Please fill in all required fields.', path: '/lost' });
        }

        const finalCategory = category === 'Other' ? otherCategory : category;

        const newItem = new Item({
            name: `${name} (${branch}, ${rollno})`, // Storing user details in name/description for MVP simplicity or just name. 
            // Requirements said: Item name, Category, Description, Location, Date, Status, Created by
            // The form fields are: Name, Branch, RollNo, Place, Kind (Category), Description (not clearly in form but "specs" in found).
            // Lost form has: Name, Branch, Roll No, Place, Kind, (No description field in original HTML properly, wait).
            // Original HTML 'lost.html' has NO description field, just "Place", "Kind".
            // Adding a description field or mapping existing fields.
            // I'll map "Name + Branch + RollNo" to User info or description?
            // Item Model has: name, category, description, location, date, status, user.

            // Let's map: 
            // Item Name -> "Kind" (e.g. Lost iPhone) -- Wait, the form asks for "Kind of Item". 
            // Let's use Category for "Kind".
            // Let's use the Form's "Other Item Name" or just "Lost Item" for Item Name if not specific.
            // Actually, let's look at `lost.html`: "Kind of Item" (select). "Please specify the item" (if other).
            // I'll use "Category" as the item name if it's generic, or the specific name.

            // Re-reading requirements: "Each item must store: Item name, Category, Description, Location, Date..."

            name: category === 'Other' ? otherCategory : category,
            category: category,
            description: `Lost by ${name} (${branch}, ${rollno}).`, // Storing reporter info in description for now
            location: place,
            date: new Date().toLocaleDateString(), // Or use a date picker if added, but current form doesn't have it. I'll use current date.
            status: 'lost',
            user: req.session.userId
        });

        await newItem.save();
        res.redirect('/items');
    } catch (error) {
        console.error(error);
        res.render('lost', { error: 'Failed to report item.', path: '/lost' });
    }
};

const getReportFoundPage = (req, res) => {
    res.render('found', { path: '/found' });
};

const reportFoundItem = async (req, res) => {
    try {
        const { name, branch, rollno, itemFound, itemSpecs } = req.body;

        // found_form.html has: Name, Branch, Rollno, Item You Found (item-found), Upload Photo (removed), Specifications (item-specs).

        const newItem = new Item({
            name: itemFound,
            category: 'Found Item', // Generic category as found form doesn't have select
            description: `${itemSpecs}. Found by ${name} (${branch}, ${rollno})`,
            location: 'Campus', // Form doesn't explicitly ask for location found, but 'item-specs' says "Specifications / Where you found it"
            date: new Date().toLocaleDateString(),
            status: 'found',
            user: req.session.userId
        });

        await newItem.save();
        res.redirect('/items');
    } catch (error) {
        console.error(error);
        res.render('found', { error: 'Failed to report item.', path: '/found' });
    }
};

const getAllItems = async (req, res) => {
    try {
        const items = await Item.find().sort({ createdAt: -1 });
        res.render('items', { items, path: '/items' });
    } catch (error) {
        console.error(error);
        res.render('items', { items: [], error: 'Failed to load items.', path: '/items' });
    }
};

module.exports = {
    getDashboard,
    getReportLostPage,
    reportLostItem,
    getReportFoundPage,
    reportFoundItem,
    getAllItems
};
