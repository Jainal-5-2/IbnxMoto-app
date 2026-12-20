import { Alert, Linking } from 'react-native';

async function open(url: string, failTitle: string, failBody: string) {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert(failTitle, failBody);
  }
}

const clean = (phone: string) => phone.replace(/[^\d+]/g, '');

/** Opens the phone dialer with the number filled in. The user still has to press call. */
export const callMechanic = (phone: string) =>
  open(`tel:${clean(phone)}`, 'Cannot open the dialer', 'This device could not open a phone app. Number: ' + phone);

/** Opens the messaging app with the number filled in. The user still has to send. */
export const smsMechanic = (phone: string) =>
  open(`sms:${clean(phone)}`, 'Cannot open messages', 'This device could not open a messaging app. Number: ' + phone);

/** Opens a map app or web map. Needs internet for map tiles and routing. */
export const directionsTo = (address: string) =>
  open(
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
    'Cannot open directions',
    'Directions need a map app or browser, and usually an internet connection.',
  );
