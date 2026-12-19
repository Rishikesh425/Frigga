const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: true,
			trim: true,
			unique: true,
		},
		type: {
			type: String,
			required: true,
			trim: true,
		},
		hasOpening: {
			type: Boolean,
			required: true,
			default: true,
		},
		totalRounds: {
			type: Number,
			required: true,
			min: 1,
			max: 10,
			default: 3,
		},
		roundPlan: {
			type: [
				{
					roundNumber: {
						type: Number,
						required: true,
						min: 1,
					},
					roundName: {
						type: String,
						required: true,
						trim: true,
					},
				},
			],
			default: [],
			validate: {
				validator: function (value) {
					const roundNumbers = value.map((entry) => entry.roundNumber);
					if (new Set(roundNumbers).size !== roundNumbers.length) {
						return false;
					}
					const update = typeof this.getUpdate === 'function' ? this.getUpdate() : null;
					const totalRounds =
						this.totalRounds ??
						update?.totalRounds ??
						update?.$set?.totalRounds ??
						3;
					return roundNumbers.every((n) => n >= 1 && n <= totalRounds);
				},
				message:
					'roundPlan entries must have unique round numbers between 1 and totalRounds',
			},
		},
	},
	{
		timestamps: true,
	},
);

module.exports = mongoose.model('Role', roleSchema);
