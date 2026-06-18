import propertyModel from '../models/propertyModel.js';
import imagekit from '../services/storageServices.js'

const createProperty = async (req, res) => {

    try {
        const { title, description, location, price, status, images } = req.body;

        if (!title || !description || !location || !price) {
            return res.status(400).json({
                message: "Missing Credentials"
            })
        }

        let imageUrls = [];


        if (req.files && req.files.length > 0) {

            const uploadPromises = req.files.map((file) => {
                return imagekit.upload({
                    file: file.buffer.toString("base64"),
                    fileName: file.originalname,
                    folder: "/stayava_properties"
                });
            });


            const uploadResults = await Promise.all(uploadPromises);

            imageUrls = uploadResults.map(result => result.url);
        }

        const property = await propertyModel.create({
            host: req.user._id,
            title,
            description,
            location,
            price,
            status,
            images: imageUrls,
        })

        res.status(201).json({
            message: "Property created successfully",
            property
        });

    } catch (error) {
        console.error("Create Property Error:", error);
        res.status(500).json({ message: "Server error creating property." });
    }

}

const updateProperty = async (req, res) => {
    try {

        let property = await propertyModel.findById(req.params.id);

        if (!property) {
            return res.status(404).json({ message: "Property not found" });
        }

        if (property.host.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: "Not authorized to update this property." });
        }

        property = await propertyModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json({
            message: "Property updated successfully",
            property
        });

    } catch (error) {
        console.error("Update Property Error:", error);
        res.status(500).json({ message: "Server error updating property." });
    }
}

const deleteProperty = async (req, res) => {
    try {
        const property = await propertyModel.findById(req.params.id);

    if (!property) {
        return res.status(404).json({ message: "Property not found" });
    }

    if (property.host.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: "Not authorized to delete this property." });
    }

    await propertyModel.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Property deleted successfully" });
    } catch (error) {
        console.error("Delete Property Error:", error);
        res.status(500).json({ message: "Server error deleting property." });
    }
}

const getAllProperties = async (req, res) => {

    try {
        const allProperties = await propertyModel.find({}).populate('host', 'name email');

        res.status(200).json({
            count: allProperties.length,
            allProperties
        });
    } catch (error) {
        console.error("Get All Properties Error:", error);
        res.status(500).json({ message: "Server error fetching properties." })
    }
}

const getAllPropertiesById = async (req, res) => {
    try {

        const allPropertiesById = await propertyModel.findById(req.params.id).populate('host', 'name email');

        if (!allPropertiesById) {
            return res.status(404).json({ message: "Property not found" });
        }

        res.status(200).json({ allPropertiesById });
    } catch (error) {
        console.error("Get Property Error:", error);
        res.status(500).json({ message: "Invalid Property ID or Server Error." });
    }
}


export default {
    createProperty,
    updateProperty,
    deleteProperty,
    getAllProperties,
    getAllPropertiesById,
}