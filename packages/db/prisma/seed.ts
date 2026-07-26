import { PrismaClient } from '@prisma/client';
import { faker } from '@faker-js/faker';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  // 1. Clean up existing data (in reverse order of dependencies)
  console.log('Cleaning up existing data...');
  await prisma.goalProgress.deleteMany();
  await prisma.goal.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.recommendation.deleteMany();
  await prisma.insight.deleteMany();
  await prisma.prediction.deleteMany();
  await prisma.dailyDigest.deleteMany();
  await prisma.healthSnapshot.deleteMany();
  await prisma.orgMembership.deleteMany();
  await prisma.organization.deleteMany();
  await prisma.userProfile.deleteMany();
  await prisma.user.deleteMany();

  // 2. Create Users
  console.log('Creating users...');
  const alice = await prisma.user.create({
    data: {
      email: 'alice@horizon.dev',
      emailVerified: true,
      name: 'Alice Cooper',
      image: faker.image.avatar(),
      role: 'USER',
      timezone: 'America/New_York',
      profile: {
        create: {
          bio: faker.person.bio(),
          dateOfBirth: new Date('1990-05-15'),
          chronotype: 'MORNING_PERSON',
          stressBaseline: 0.3,
          energyBaseline: 0.7,
          sleepTarget: 7.5,
          stepTarget: 10000,
          workStartTime: '09:00',
          workEndTime: '17:00',
          onboardingCompleted: true,
        },
      },
    },
  });

  const bob = await prisma.user.create({
    data: {
      email: 'bob@horizon.dev',
      emailVerified: true,
      name: 'Bob Builder',
      image: faker.image.avatar(),
      role: 'USER',
      profile: {
        create: {
          bio: faker.person.bio(),
          chronotype: 'EVENING_PERSON',
          onboardingCompleted: true,
        },
      },
    },
  });

  // 3. Create Organization
  console.log('Creating organization...');
  const org = await prisma.organization.create({
    data: {
      name: 'Acme Corp',
      slug: 'acme-corp',
      description: 'A demo organization for Horizon.',
      planType: 'pro',
      memberships: {
        create: [
          { userId: alice.id, role: 'OWNER' },
          { userId: bob.id, role: 'MEMBER' },
        ],
      },
    },
  });

  // 4. Generate 6 months of Daily Digests and Health Snapshots for Alice
  console.log('Generating 6 months of health data for Alice...');
  const snapshots = [];
  const digests = [];
  
  const today = new Date();
  for (let i = 180; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    date.setHours(12, 0, 0, 0); // Noon to avoid timezone weirdness

    const dayOfWeek = date.getDay(); // 0 = Sunday, 1 = Monday
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

    // Simulate realistic patterns
    // High stress on Mon/Tue, recovering towards Friday. Good sleep on weekend.
    let baseStress = isWeekend ? 0.2 : (dayOfWeek <= 2 ? 0.7 : 0.4);
    let baseSleep = isWeekend ? 8.5 : (dayOfWeek <= 2 ? 6.0 : 7.0);
    
    // Add some random noise
    const stress = Math.min(1, Math.max(0, baseStress + (Math.random() * 0.2 - 0.1)));
    const sleep = Math.min(12, Math.max(4, baseSleep + (Math.random() * 1.5 - 0.75)));
    
    const steps = isWeekend ? Math.floor(Math.random() * 8000 + 4000) : Math.floor(Math.random() * 5000 + 3000);
    const workload = isWeekend ? 0.1 : 0.8 + (Math.random() * 0.2 - 0.1);

    const activeMins = Math.floor(steps / 100);

    // Push Snapshots
    snapshots.push({
      userId: alice.id,
      metricType: 'STRESS_LEVEL' as const,
      value: stress,
      unit: 'index',
      source: 'APPLE_HEALTH',
      recordedAt: date,
    });
    snapshots.push({
      userId: alice.id,
      metricType: 'SLEEP_DURATION' as const,
      value: sleep,
      unit: 'hours',
      source: 'APPLE_HEALTH',
      recordedAt: date,
    });
    snapshots.push({
      userId: alice.id,
      metricType: 'STEPS' as const,
      value: steps,
      unit: 'count',
      source: 'APPLE_HEALTH',
      recordedAt: date,
    });
    snapshots.push({
      userId: alice.id,
      metricType: 'WORKLOAD_SCORE' as const,
      value: workload,
      unit: 'index',
      source: 'RESCUETIME',
      recordedAt: date,
    });

    // Push Digest
    digests.push({
      userId: alice.id,
      date: date,
      sleepDuration: sleep,
      steps: steps,
      activeMinutes: activeMins,
      stressLevel: stress,
      workloadScore: workload,
      computedBurnoutRisk: stress * 0.6 + workload * 0.4,
      dataCompleteness: 0.95,
    });
  }

  // Insert snapshots in chunks to avoid query limits
  console.log('Inserting snapshots...');
  const chunkSize = 200;
  for (let i = 0; i < snapshots.length; i += chunkSize) {
    const chunk = snapshots.slice(i, i + chunkSize);
    await prisma.healthSnapshot.createMany({ data: chunk });
  }

  console.log('Inserting daily digests...');
  await prisma.dailyDigest.createMany({ data: digests });

  // 5. Create Predictions
  console.log('Creating predictions...');
  const future7 = new Date(); future7.setDate(today.getDate() + 7);
  const future14 = new Date(); future14.setDate(today.getDate() + 14);
  const future30 = new Date(); future30.setDate(today.getDate() + 30);

  await prisma.prediction.createMany({
    data: [
      {
        userId: alice.id,
        horizon: 'SEVEN_DAYS',
        periodStart: today,
        periodEnd: future7,
        burnoutRiskScore: 0.35,
        burnoutRiskLevel: 'LOW',
        energyForecast: [0.7, 0.72, 0.68, 0.75, 0.8, 0.85, 0.82],
        confidenceScore: 0.88,
        primaryFactors: ['Consistent sleep', 'Moderate workload'],
        explanation: 'Your sleep patterns have stabilized over the past week, and your workload metrics show a healthy distribution of deep work vs. breaks.',
        modelVersion: 'v1.2.0',
      },
      {
        userId: alice.id,
        horizon: 'FOURTEEN_DAYS',
        periodStart: today,
        periodEnd: future14,
        burnoutRiskScore: 0.42,
        burnoutRiskLevel: 'MODERATE',
        energyForecast: [0.7, 0.72, 0.68, 0.75, 0.8, 0.85, 0.82, 0.7, 0.65, 0.6, 0.6, 0.7, 0.8, 0.8],
        confidenceScore: 0.75,
        primaryFactors: ['Upcoming heavy meeting schedule', 'Historical mid-month stress spikes'],
        explanation: 'Based on calendar density over the next two weeks, there is a moderate risk of energy depletion around day 10. Consider scheduling recovery blocks.',
        modelVersion: 'v1.2.0',
      },
      {
        userId: alice.id,
        horizon: 'THIRTY_DAYS',
        periodStart: today,
        periodEnd: future30,
        burnoutRiskScore: 0.55,
        burnoutRiskLevel: 'MODERATE',
        energyForecast: Array.from({ length: 30 }, () => 0.6 + Math.random() * 0.3),
        confidenceScore: 0.65,
        primaryFactors: ['Sustained cognitive load', 'Decreasing HRV trend'],
        explanation: 'Long-term trends show a slight decrease in heart rate variability alongside sustained cognitive load. Proactive rest is recommended.',
        modelVersion: 'v1.2.0',
      }
    ]
  });

  // 6. Create Insights
  console.log('Creating insights...');
  await prisma.insight.createMany({
    data: [
      {
        userId: alice.id,
        category: 'PATTERN',
        title: 'Tuesday Stress Spikes',
        summary: 'Your stress levels are 30% higher on Tuesdays.',
        detail: 'Analyzing the past 6 months, Tuesdays consistently show the highest stress index. This correlates with your weekly sync meetings.',
        relatedMetrics: ['STRESS_LEVEL', 'HRV'],
        confidenceScore: 0.92,
      },
      {
        userId: alice.id,
        category: 'SLEEP',
        title: 'Sleep Rebound on Weekends',
        summary: 'You sleep 1.5h longer on weekends.',
        detail: 'You are accumulating sleep debt during the week (avg 6.2h) and paying it off on weekends (avg 7.8h).',
        relatedMetrics: ['SLEEP_DURATION'],
        confidenceScore: 0.89,
      },
      {
        userId: alice.id,
        category: 'PRODUCTIVITY',
        title: 'Deep Work Sweet Spot',
        summary: 'Mornings are your most productive time.',
        detail: '90% of your uninterrupted deep work blocks happen between 9am and 11am.',
        relatedMetrics: ['WORKLOAD_SCORE', 'FOCUS_SCORE'],
        confidenceScore: 0.85,
      },
      {
        userId: alice.id,
        category: 'RECOVERY',
        title: 'Activity Boosts Mood',
        summary: 'Days with >8k steps end with higher mood scores.',
        detail: 'When you achieve your step goal, your evening mood scores are on average 2 points higher.',
        relatedMetrics: ['STEPS', 'MOOD_SCORE'],
        confidenceScore: 0.81,
      },
      {
        userId: alice.id,
        category: 'ANOMALY',
        title: 'Unusual Low HRV',
        summary: 'Your HRV dropped significantly last night.',
        detail: 'Your HRV dropped below your 30-day baseline. This might indicate incomplete recovery or oncoming illness.',
        relatedMetrics: ['HRV'],
        confidenceScore: 0.78,
      }
    ]
  });

  // 7. Create Recommendations
  console.log('Creating recommendations...');
  await prisma.recommendation.createMany({
    data: [
      {
        userId: alice.id,
        title: 'Block Tuesday Mornings',
        description: 'Schedule a 2-hour "No Meeting" block on Tuesday mornings.',
        reasoning: 'To counteract the consistent stress spikes observed on Tuesdays.',
        priority: 5,
        category: 'STRESS',
        estimatedImpact: 0.8,
      },
      {
        userId: alice.id,
        title: 'Wind Down Routine',
        description: 'Start a 30-minute screen-free wind down routine at 10 PM.',
        reasoning: 'To improve weekday sleep duration and reduce the weekend sleep rebound effect.',
        priority: 4,
        category: 'SLEEP',
        estimatedImpact: 0.6,
      },
      {
        userId: alice.id,
        title: 'Mid-day Walk',
        description: 'Take a 15-minute walk around 2 PM.',
        reasoning: 'To boost afternoon energy levels which tend to dip historically.',
        priority: 3,
        category: 'ACTIVITY',
        estimatedImpact: 0.5,
      },
      {
        userId: alice.id,
        title: 'Limit Late Caffeine',
        description: 'Avoid caffeine after 2 PM.',
        reasoning: 'Your late afternoon coffee intake correlates with slightly delayed sleep onset.',
        priority: 4,
        category: 'SLEEP',
        estimatedImpact: 0.7,
      },
      {
        userId: alice.id,
        title: 'Protect Your Mornings',
        description: 'Move recurring morning meetings to the afternoon.',
        reasoning: 'Since 9am-11am is your peak focus time, protecting it will maximize your productivity.',
        priority: 5,
        category: 'PRODUCTIVITY',
        estimatedImpact: 0.9,
      }
    ]
  });

  // 8. Create Goals
  console.log('Creating goals...');
  await prisma.goal.createMany({
    data: [
      {
        userId: alice.id,
        category: 'SLEEP',
        title: '7 Hours Weekday Sleep',
        description: 'Consistently get 7 hours of sleep from Sunday night to Thursday night.',
        targetValue: 7.0,
        unit: 'hours',
        startDate: today,
        streakDays: 3,
        bestStreak: 12,
      },
      {
        userId: alice.id,
        category: 'ACTIVITY',
        title: 'Daily 10k Steps',
        description: 'Hit 10,000 steps every day.',
        targetValue: 10000,
        unit: 'steps',
        startDate: today,
        streakDays: 1,
        bestStreak: 45,
      },
      {
        userId: alice.id,
        category: 'RECOVERY',
        title: 'Weekly Digital Detox',
        description: 'Keep weekend screen time under 2 hours.',
        targetValue: 2.0,
        unit: 'hours',
        startDate: today,
        streakDays: 2,
        bestStreak: 5,
      }
    ]
  });

  // 9. Create Notifications
  console.log('Creating notifications...');
  await prisma.notification.createMany({
    data: [
      {
        userId: alice.id,
        type: 'BURNOUT_ALERT',
        channel: 'IN_APP',
        title: 'Elevated Stress Detected',
        body: 'Your stress levels have been consistently high for the past 3 days. Consider reviewing your workload.',
        isRead: false,
      },
      {
        userId: alice.id,
        type: 'WEEKLY_SUMMARY',
        channel: 'EMAIL',
        title: 'Your Weekly Horizon Summary',
        body: 'Great job this week! You hit your step goal 5 times and improved your average sleep by 20 minutes.',
        isRead: true,
        readAt: new Date(),
      },
      {
        userId: alice.id,
        type: 'INSIGHT_READY',
        channel: 'IN_APP',
        title: 'New Insight Available',
        body: 'We noticed a pattern in your Tuesday stress levels.',
        isRead: false,
      }
    ]
  });

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
