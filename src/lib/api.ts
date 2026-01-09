import {
  donationSchema,
  loginSchema,
  type LoginData,
  type Donation,
} from './schemas';
import { z } from 'zod';
import { subDays, formatISO, startOfDay } from 'date-fns';

// Helper to generate dynamic dates relative to today, ensuring a full ISO string
const today = new Date();
const dates = {
  day0: formatISO(startOfDay(today)),
  day1: formatISO(startOfDay(subDays(today, 1))),
  day2: formatISO(startOfDay(subDays(today, 2))),
  day3: formatISO(startOfDay(subDays(today, 3))),
  day4: formatISO(startOfDay(subDays(today, 4))),
  day5: formatISO(startOfDay(subDays(today, 5))),
  day6: formatISO(startOfDay(subDays(today, 6))),
  day10: formatISO(startOfDay(subDays(today, 10))),
  day15: formatISO(startOfDay(subDays(today, 15))),
};

// Mock data
const mockDonations: Donation[] = [
  // Last 7 days
  {
    id: 1,
    name: 'Alice',
    amount: 150000,
    message: 'Great stream!',
    date: dates.day0,
  },
  {
    id: 2,
    name: 'Bob',
    amount: 50000,
    message: 'Loving the content!',
    date: dates.day1,
  },
  {
    id: 3,
    name: 'Charlie',
    amount: 250000,
    message: 'For the new setup!',
    date: dates.day1,
  },
  { id: 4, name: 'Diana', amount: 20000, message: 'Pog', date: dates.day2 },
  {
    id: 5,
    name: 'Ethan',
    amount: 500000,
    message: 'Keep up the amazing work!',
    date: dates.day3,
  },
  { id: 6, name: 'Fiona', amount: 100000, message: '', date: dates.day3 },
  {
    id: 7,
    name: 'George',
    amount: 75000,
    message: 'First time donating!',
    date: dates.day4,
  },
  {
    id: 8,
    name: 'Hannah',
    amount: 200000,
    message: "Let's gooo!",
    date: dates.day5,
  },
  {
    id: 9,
    name: 'Ian',
    amount: 10000,
    message: 'For the memes',
    date: dates.day5,
  },
  {
    id: 10,
    name: 'Jane',
    amount: 300000,
    message: 'This community is the best',
    date: dates.day6,
  },

  // Older data
  {
    id: 11,
    name: 'Kyle',
    amount: 120000,
    message: "From last week's stream",
    date: dates.day10,
  },
  {
    id: 12,
    name: 'Laura',
    amount: 80000,
    message: 'Awesome!',
    date: dates.day10,
  },
  {
    id: 13,
    name: 'Mike',
    amount: 1000000,
    message: 'Massive support!',
    date: dates.day15,
  },
  { id: 14, name: 'Nora', amount: 30000, message: 'Hi!', date: dates.day15 },
];

const donationsResponseSchema = z.array(donationSchema);

// Mock API function to simulate fetching data
export const getDonations = async (): Promise<Donation[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate a potential API failure
      if (Math.random() > 0.95) {
        // Lowered failure chance for better testing
        reject(new Error('Failed to fetch donations from the server.'));
        return;
      }

      // Use safeParse for validation
      const validationResult = donationsResponseSchema.safeParse(mockDonations);

      if (!validationResult.success) {
        console.error(
          'Zod validation error:',
          validationResult.error.flatten()
        );
        reject(new Error('Invalid data format received from server.'));
        return;
      }

      resolve(validationResult.data);
    }, 1000); // 1 second delay
  });
};

// Mock Login API
export const loginUser = async (
  data: LoginData
): Promise<{ success: true }> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Basic validation simulation
      if (
        data.email === 'streamer@example.com' &&
        data.password === 'password123'
      ) {
        resolve({ success: true });
      } else {
        reject(new Error('Invalid email or password. Please try again.'));
      }
    }, 1500); // Simulate network delay
  });
};
