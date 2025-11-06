import { db } from './database';

export function seedDatabase() {
  console.log('Seeding database...');

  // Create users
  const pawel = db.createUser(
    'pawel@example.com',
    'password123',
    'Pawel Czerwinski',
    'pawel_czerwinski'
  );

  const james = db.createUser(
    'james@example.com',
    'password123',
    'James',
    'james'
  );

  const will = db.createUser(
    'will@example.com',
    'password123',
    'Will Kenny',
    'willkenny'
  );

  const beth = db.createUser(
    'beth@example.com',
    'password123',
    'Beth Williams',
    'bethwilliams'
  );

  const rev = db.createUser(
    'rev@example.com',
    'password123',
    'Rev Shawn',
    'revshawn'
  );

  // Create photos
  const photoUrls = [
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e',
    'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05',
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e',
    'https://images.unsplash.com/photo-1472214103451-9374bd1c798e',
    'https://images.unsplash.com/photo-1426604966848-d7adac402bff',
    'https://images.unsplash.com/photo-1501594907352-04cda38ebc29',
    'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1',
    'https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5',
    'https://images.unsplash.com/photo-1519681393784-d120267933ba',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
  ];

  const captions = [
    'Mountain sunrise',
    'Forest path',
    'Ocean waves',
    'Desert landscape',
    'City lights',
    'Autumn leaves',
    'Winter wonderland',
    'Spring flowers',
    'Summer beach',
    'Starry night',
    'Milky way',
    'Northern lights',
  ];

  photoUrls.forEach((url, index) => {
    db.createPhoto(pawel.id, url, captions[index]);
  });

  // Create chats
  const chat1 = db.createChat([pawel.id, james.id]);
  const chat2 = db.createChat([pawel.id, will.id]);
  const chat3 = db.createChat([pawel.id, beth.id]);
  const chat4 = db.createChat([pawel.id, rev.id]);

  // Create messages
  db.createMessage(
    chat1.id,
    james.id,
    "Really love your most recent photo. I've been trying to capture the same thing for a few months and would love some tips!"
  );
  db.createMessage(
    chat1.id,
    pawel.id,
    "A fast 50mm like f1.8 would help with the bokeh. I've been using primes as they tend to get a bit sharper images."
  );
  db.createMessage(
    chat1.id,
    james.id,
    'Thank you! That was very helpful!'
  );

  db.createMessage(
    chat2.id,
    will.id,
    "I know... I'm trying to get the funds."
  );

  db.createMessage(
    chat3.id,
    beth.id,
    "I'm looking for tips around capturing the milky way. I have a 6D with a 24-100mm..."
  );

  db.createMessage(
    chat4.id,
    rev.id,
    "Wanted to ask if you're available for a portrait shoot next week."
  );

  console.log('Database seeded successfully!');
  console.log(`- ${db.getAllUsers().length} users created`);
  console.log(`- ${db.getAllPhotos().length} photos created`);
}

