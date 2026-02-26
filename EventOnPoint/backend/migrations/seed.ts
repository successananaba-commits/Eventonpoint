import { TierModel } from '../models/Tier';
import { TIER_INFO } from '../../shared/constants';
import { connectDB, disconnectDB } from '../config/database';

const seedTiers = async () => {
  try {
    await connectDB();

    console.log('🌱 Seeding tiers...');

    // Clear existing tiers
    await TierModel.deleteMany({});

    // Create tiers
    const tiers = Object.entries(TIER_INFO).map(([_, tierData]) => ({
      name: tierData.name,
      description: tierData.description,
      maxGuests: tierData.maxGuests,
      maxBudget: tierData.maxBudget,
      vendorLimit: tierData.vendorLimit,
      features: tierData.features,
    }));

    await TierModel.insertMany(tiers);

    console.log('✅ Tiers seeded successfully');
    await disconnectDB();
  } catch (error) {
    console.error('❌ Error seeding tiers:', error);
    process.exit(1);
  }
};

seedTiers();
