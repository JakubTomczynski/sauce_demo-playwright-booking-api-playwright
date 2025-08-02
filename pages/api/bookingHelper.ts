import { expect, request } from '@playwright/test';
import { APIRequestContext } from '@playwright/test';

const baseUrl = 'https://restful-booker.herokuapp.com';

export class BookingApi {
  readonly reqContext: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.reqContext = request;
  }

  public async getAuthToken(): Promise<string> {
    const response = await this.reqContext.post(`${baseUrl}/auth`, {
      data: {
        username: 'admin',
        password: 'password123',
      },
    });
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    return body.token;
  }

  public async createBooking() {
    const response = await this.reqContext.post(`${baseUrl}/booking`, {
      data: {
        firstname: 'Jakub',
        lastname: 'Tester',
        totalprice: 150,
        depositpaid: true,
        bookingdates: {
          checkin: '2025-08-10',
          checkout: '2025-08-15',
        },
        additionalneeds: 'breakfast',
      },
    });
    expect(response.ok()).toBeTruthy();
    return response.json();
  }

  public async updateBooking(id: number, token: string) {
    const response = await this.reqContext.put(`${baseUrl}/booking/${id}`, {
      headers: {
        Cookie: `token=${token}`,
        Accept: 'application/json',
      },
      data: {
        firstname: 'Jacobs',
        lastname: 'NoTesterrer',
        totalprice: 200,
        depositpaid: false,
        bookingdates: {
          checkin: '2025-08-12',
          checkout: '2025-08-18',
        },
        additionalneeds: 'Late checkout',
      },
    });
    expect(response.ok()).toBeTruthy();
    return response.json();
  }

  public async deleteBooking(id: number, token: string) {
    const response = await this.reqContext.delete(`${baseUrl}/booking/${id}`, {
      headers: {
        Cookie: `token=${token}`,
      },
    });
    expect(response.status()).toBe(201);
  }
}
