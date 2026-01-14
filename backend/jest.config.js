module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  transform: {
    '^.+\\.(t|j)s$': ['ts-jest', { tsconfig: 'tsconfig.json' }],
  },
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: './',
  moduleNameMapper: {
    '^src/(.*)$': '<rootDir>/src/$1',
  },
  // 🔽 Esto es clave para que Jest no rompa los decoradores
  globals: {
    'ts-jest': {
      isolatedModules: false,
      tsconfig: 'tsconfig.json',
    },
  },
  verbose: true,
};
