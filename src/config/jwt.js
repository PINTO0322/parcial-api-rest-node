const secret = process.env.JWT_SECRET;

if (!secret || Buffer.byteLength(secret, 'utf8') < 32) {
  throw new Error('Configura JWT_SECRET con al menos 32 bytes.');
}

module.exports = {
  secret,
  algorithm: 'HS256',
  issuer: 'parcial-api-rest-node',
  expiresIn: 60
};
