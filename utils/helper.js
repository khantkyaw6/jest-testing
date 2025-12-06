exports.sum = (a, b) => {
	return a + b;
};

exports.deleteUserById = (array = [], id) => {
	return array.filter((user) => user.id !== id);

	// return array;
};

exports.findUserById = (array = [], id) => {
	return array.find((user) => user.id === id);
};
