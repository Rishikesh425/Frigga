const Role = require('../models/role');
const handleControllerError = require('../utils/handleError');

exports.createRole = async (req, res) => {
	try {
		const role = await Role.create(req.body);
		res.status(201).json(role);
	} catch (error) {
		return handleControllerError(res, 'Error creating role', error);
	}
};

exports.getRoles = async (req, res) => {
	try {
		const roles = await Role.find().sort({ createdAt: -1 });
		res.status(200).json(roles);
	} catch (error) {
		return handleControllerError(res, 'Error fetching roles', error);
	}
};

exports.updateRole = async (req, res) => {
	try {
		const role = await Role.findByIdAndUpdate(req.params.id, req.body, {
			new: true,
			runValidators: true,
		});

		if (!role) {
			return res.status(404).json({
				message: 'Role not found',
			});
		}

		res.status(200).json(role);
	} catch (error) {
		return handleControllerError(res, 'Error updating role', error);
	}
};

exports.deleteRole = async (req, res) => {
	try {
		const role = await Role.findByIdAndDelete(req.params.id);

		if (!role) {
			return res.status(404).json({
				message: 'Role not found',
			});
		}

		res.status(200).json({
			message: 'Role deleted successfully',
		});
	} catch (error) {
		return handleControllerError(res, 'Error deleting role', error);
	}
};
