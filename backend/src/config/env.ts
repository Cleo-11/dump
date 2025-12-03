import dotenv from 'dotenv';
dotenv.config();

const env = {
  PORT: process.env.PORT || '8000',
  DATABASE_URL: process.env.DATABASE_URL || '',
  SPOTIFY_CLIENT_ID: process.env.SPOTIFY_CLIENT_ID || '',
  SPOTIFY_CLIENT_SECRET: process.env.SPOTIFY_CLIENT_SECRET || '',
  SPOTIFY_REDIRECT_URI: process.env.SPOTIFY_REDIRECT_URI || '',
  JWT_SECRET: process.env.JWT_SECRET || '',
  TOKEN_ENCRYPTION_KEY: process.env.TOKEN_ENCRYPTION_KEY || '',
  AWS_REGION: process.env.AWS_REGION || 'ap-south-1'
};

export default env;
