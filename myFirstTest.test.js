const { sum, deleteUserById, findUserById } = require('./utils/helper');

beforeEach(() => {
	console.log('Running This before task.');
});

afterEach(() => {
	console.log('Running This after task.');
});

beforeAll(()=>{
	console.log("This run before all task.")
});

afterAll(()=>{
	console.log("This run after all task.")
})

describe('Number Operation.', () => {
	test('1 plus 1 equal to 2.', () => {
		let a = 1;
		let b = 1;

		expect(a + b).toBe(2);
	});

	test('5 plus 6 not equal to 10.', () => {
		let a = 5;
		let b = 6;

		expect(a + b).not.toBe(10);
	});
});

describe('Testing other matcher methods', () => {
	test('Testing that a variable is undefined.', () => {
		let number = undefined;

		expect(number).not.toBeDefined();
		expect(number).toBeUndefined();
		expect(number).not.toBeNull();
		expect(number).toBeFalsy();
		expect(number).not.toBeTruthy();
	});

	test('Should expect zero to act like zero.', () => {
		let number = 0;
		expect(number).toBeDefined();
		expect(number).not.toBeUndefined();
		expect(number).not.toBeNull();
		expect(number).toBeFalsy();
		expect(number).not.toBeTruthy();
	});

	test('Number comparison.', () => {
		const a = 1;
		const b = 2;

		expect(a + b).toBeGreaterThan(2);
		expect(a + b).toBeGreaterThanOrEqual(3);
		expect(a + b).toBeLessThanOrEqual(5);
		expect(a + b).toBeLessThan(10);
	});

	test("There should be no 'I' in team.", () => {
		let string = 'teami';
		expect(string).not.toMatch(/I/);
	});

	test("There is 'stop' in Christoper.", () => {
		let string = 'Christopher';
		expect(string).toMatch(/stop/);
	});

	const shoppingList = ['Pizza', 'IPhone', 'Curry', 'Oranges'];

	test("Check the shoppingList doesn't have 'PS4'.", () => {
		expect(shoppingList).not.toContain('PS4');
		expect(shoppingList).toContain('Pizza');
	});
});

// testing reference and primitive type equality

describe('Testing Reference equality.', () => {
	const user = {
		name: 'kian',
	};
	user['age'] = 26;

	test('Should return a user object with age as 26', () => {
		expect(user).toEqual({
			name: 'kian',
			age: 26,
		});
	});

	test('Should return a user with a name and age key', () => {
		expect(user).toEqual(
			expect.objectContaining({
				name: expect.any(String),
				age: expect.any(Number),
			})
		);
	});

	test('Array equality', () => {
		const users = ['Mg', 'Ma', 'Khant'];

		users.push('Azon');

		expect(users).toEqual(['Mg', 'Ma', 'Khant', 'Azon']);
		expect(users).toEqual(expect.arrayContaining([expect.any(String)]));

		const userObjectInArray = [
			{
				name: 'Mg',
				age: 23,
			},
			{
				name: 'Ma',
				age: 25,
			},
			{
				name: 'Khant',
				age: 26,
			},
		];

		userObjectInArray.push({
			name: 'Azon',
			age: 27,
		});

		expect(userObjectInArray).toEqual(
			expect.arrayContaining([
				expect.objectContaining({
					name: expect.any(String),
					age: expect.any(Number),
				}),
			])
		);
	});
});

describe('Testing imported function', () => {
	const users = [
		{
			id: 1,
			name: 'Mg',
			age: 23,
		},
		{
			id: 2,
			name: 'Ma',
			age: 25,
		},
		{
			id: 3,
			name: 'Khant',
			age: 26,
		},
		{
			id: 4,
			name: 'Azon',
			age: 27,
		},
	];

	test('Sum function should add 2 numbers', () => {
		expect(sum(5, 3)).toBe(8);
	});

	test('deleteUserById function should delete user by id', () => {
		expect(deleteUserById(users, 1)).toEqual([
			{
				id: 2,
				name: 'Ma',
				age: 25,
			},
			{
				id: 3,
				name: 'Khant',
				age: 26,
			},
			{
				id: 4,
				name: 'Azon',
				age: 27,
			},
		]);

		// expect(deleteUserById(users, 1).length).toBe(3);
	});

	test('findUserById function should return the user by id', () => {
		expect(findUserById(users, 4)).toEqual({
			id: 4,
			name: 'Azon',
			age: 27,
		});

		expect(findUserById(users, 10)).toBeUndefined();
	});
});
