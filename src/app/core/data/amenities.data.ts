import { upload } from './assets';

const am = (title: string, id: string) => ({
  title,
  src: upload('amenities', 'amenity_' + id, 'jpeg'),
});
export const AMENITIES = [
  am('24 Hour Front Desk', '580edb90f4b41dfa0e195bca229744e4'),
  am('Free High Speed Wi-Fi', 'c0977a66dfafb06d254db3090974ce03'),
  am('Free Parking', '781f8f89da9c603fb3a0a753100785c1'),
  am('Boat Parking with Charging', 'c3407817ca797fd4af860e8c0bd62341'),
  am('Truck Parking', '4935171e0c9f80f79672658ebbb7fb01'),
  am('Large Gazebo with Picnic Tables', '9be07f2737473f4f62e5afceca600f18'),
  am('BBQ Grill', '3c0d2f243d4d2d7da5da272ff96c3d62'),
  am('Cornhole', 'd2ec38bbdbcfee93fe66ec5211e4c41a'),
  am('Coffee Bar', '580c131e778727ac6be14b462e42c0ec'),
  am('Guest Laundry', '94be03649d98a10ccd21220884dc7c33'),
  am('Pet Friendly', 'b6f3f3ab2d797bd8b5efd7488055fef1'),
  am('Dog Play Area', '22317f2beac4d90e075617c3401f91c2'),
  am('Bag Ice Machine', 'bc2e84e880e4ea03f53cd93671607304'),
  am('Ice Vending Machine', '209906493de98e1c4522ce6518bacf75'),
  am('Cold Drink Vending', '59bf5c1da14e98ff4c4ae84ec3fde9ad'),
  am('Snack Vending', 'f598b9db1a3637ab02ed3b85996f8e74'),
];
