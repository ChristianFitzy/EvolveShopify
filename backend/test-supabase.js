// Test Supabase Connection
// Run: node backend/test-supabase.js

import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config({ path: './backend/.env' });

console.log('🔧 Testing Supabase Connection...\n');

// Check environment variables
console.log('Environment Variables:');
console.log('- SUPABASE_URL:', process.env.SUPABASE_URL ? '✅ Set' : '❌ Missing');
console.log('- SUPABASE_ANON_KEY:', process.env.SUPABASE_ANON_KEY ? '✅ Set' : '❌ Missing');
console.log('- SUPABASE_SERVICE_KEY:', process.env.SUPABASE_SERVICE_KEY ? '✅ Set' : '❌ Missing');
console.log('');

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_KEY) {
    console.error('❌ Missing required environment variables');
    process.exit(1);
}

// Create Supabase client with service key (for write access)
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_KEY
);

async function testConnection() {
    try {
        console.log('📊 Test 1: Reading Vehicle Makes...');
        const { data: makes, error: makesError } = await supabase
            .from('vehicle_makes')
            .select('*')
            .limit(5);

        if (makesError) {
            console.error('❌ Error reading vehicle_makes:', makesError.message);
            return;
        }

        console.log(`✅ Successfully read ${makes.length} vehicle makes:`);
        makes.forEach(make => {
            console.log(`   - ${make.name} (${make.slug})`);
        });
        console.log('');

        console.log('📊 Test 2: Reading Vehicles with Details...');
        const { data: vehicles, error: vehiclesError } = await supabase
            .from('vehicle_details')
            .select('*')
            .limit(5);

        if (vehiclesError) {
            console.error('❌ Error reading vehicle_details:', vehiclesError.message);
            return;
        }

        console.log(`✅ Successfully read ${vehicles.length} vehicles:`);
        vehicles.forEach(v => {
            console.log(`   - ${v.year} ${v.make} ${v.model} ${v.submodel || ''} ${v.engine || ''}`);
        });
        console.log('');

        console.log('📊 Test 3: Counting Records...');
        const { count: makesCount, error: countError1 } = await supabase
            .from('vehicle_makes')
            .select('*', { count: 'exact', head: true });

        const { count: modelsCount, error: countError2 } = await supabase
            .from('vehicle_models')
            .select('*', { count: 'exact', head: true });

        const { count: vehiclesCount, error: countError3 } = await supabase
            .from('vehicles')
            .select('*', { count: 'exact', head: true });

        if (countError1 || countError2 || countError3) {
            console.error('❌ Error counting records');
            return;
        }

        console.log('✅ Database Statistics:');
        console.log(`   - Vehicle Makes: ${makesCount}`);
        console.log(`   - Vehicle Models: ${modelsCount}`);
        console.log(`   - Total Vehicles: ${vehiclesCount}`);
        console.log('');

        console.log('📊 Test 4: Testing Write Access (Insert & Delete)...');

        // Insert a test make
        const { data: newMake, error: insertError } = await supabase
            .from('vehicle_makes')
            .insert({
                name: 'Test Manufacturer',
                slug: 'test-manufacturer-' + Date.now()
            })
            .select()
            .single();

        if (insertError) {
            console.error('❌ Error inserting test make:', insertError.message);
            console.log('   (This might be a permissions issue with the service key)');
            return;
        }

        console.log(`✅ Successfully inserted test make: ${newMake.name}`);

        // Delete the test make
        const { error: deleteError } = await supabase
            .from('vehicle_makes')
            .delete()
            .eq('id', newMake.id);

        if (deleteError) {
            console.error('❌ Error deleting test make:', deleteError.message);
            return;
        }

        console.log('✅ Successfully deleted test make');
        console.log('');

        console.log('🎉 All tests passed! Supabase connection is working correctly.\n');
        console.log('Next steps:');
        console.log('1. Install @supabase/supabase-js in backend: cd backend && npm install @supabase/supabase-js');
        console.log('2. Update backend/src/db/connection.ts to use Supabase client');
        console.log('3. Update all route files to use Supabase instead of pg');

    } catch (error) {
        console.error('❌ Unexpected error:', error.message);
        console.error(error);
    }
}

testConnection();
