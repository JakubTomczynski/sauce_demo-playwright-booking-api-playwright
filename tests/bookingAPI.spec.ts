import { test, request } from '@playwright/test';
import { BookingApi } from '../pages/api/bookingHelper';

test.only('Create, update and delete booking via API', async ({ request }) => {
  const api = new BookingApi(request);
  const token = await api.getAuthToken();

  const created = await api.createBooking();
  console.log('created name:', created.booking.firstname);

  const bookingId = created.bookingid;
  console.log('Booking Id:', bookingId);

  const updated = await api.updateBooking(bookingId, token);
  console.log('Updated name:', updated.firstname);

  await api.deleteBooking(bookingId, token);
});
