import type { District } from '@/types/district';

export const PUNJAB_DISTRICTS: District[] = [
  // ─── 1. LAHORE ───────────────────────────────────────────────────────
  {
    id: 'dist_lahore',
    name: 'Lahore',
    code: 'LHR',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_lahore_city',
        name: 'Lahore City',
        code: 'LHR-CTY',
        districtId: 'dist_lahore',
        unionCouncils: [
          { id: 'uc_lahore_gulberg', name: 'Gulberg', code: 'GLB', tehsilId: 'teh_lahore_city', districtId: 'dist_lahore' },
          { id: 'uc_lahore_gardentown', name: 'Garden Town', code: 'GDT', tehsilId: 'teh_lahore_city', districtId: 'dist_lahore' },
          { id: 'uc_lahore_icchra', name: 'Icchra', code: 'ICH', tehsilId: 'teh_lahore_city', districtId: 'dist_lahore' },
        ],
      },
      {
        id: 'teh_lahore_cantt',
        name: 'Lahore Cantt',
        code: 'LHR-CNT',
        districtId: 'dist_lahore',
        unionCouncils: [
          { id: 'uc_lahore_cantt_saddar', name: 'Saddar', code: 'SDR', tehsilId: 'teh_lahore_cantt', districtId: 'dist_lahore' },
          { id: 'uc_lahore_walton', name: 'Walton', code: 'WLT', tehsilId: 'teh_lahore_cantt', districtId: 'dist_lahore' },
        ],
      },
      {
        id: 'teh_lahore_shalimar',
        name: 'Shalimar',
        code: 'LHR-SHM',
        districtId: 'dist_lahore',
        unionCouncils: [
          { id: 'uc_lahore_baghbanpura', name: 'Baghbanpura', code: 'BGP', tehsilId: 'teh_lahore_shalimar', districtId: 'dist_lahore' },
          { id: 'uc_lahore_shahdara', name: 'Shahdara', code: 'SHD', tehsilId: 'teh_lahore_shalimar', districtId: 'dist_lahore' },
          { id: 'uc_lahore_begampura', name: 'Begampura', code: 'BGM', tehsilId: 'teh_lahore_shalimar', districtId: 'dist_lahore' },
        ],
      },
      {
        id: 'teh_lahore_modeltown',
        name: 'Model Town',
        code: 'LHR-MDL',
        districtId: 'dist_lahore',
        unionCouncils: [
          { id: 'uc_lahore_township', name: 'Township', code: 'TWN', tehsilId: 'teh_lahore_modeltown', districtId: 'dist_lahore' },
          { id: 'uc_lahore_faisal_town', name: 'Faisal Town', code: 'FST', tehsilId: 'teh_lahore_modeltown', districtId: 'dist_lahore' },
        ],
      },
    ],
  },

  // ─── 2. FAISALABAD ──────────────────────────────────────────────────
  {
    id: 'dist_faisalabad',
    name: 'Faisalabad',
    code: 'FSD',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_faisalabad_city',
        name: 'Faisalabad City',
        code: 'FSD-CTY',
        districtId: 'dist_faisalabad',
        unionCouncils: [
          { id: 'uc_fsd_peoples_colony', name: 'Peoples Colony', code: 'PPC', tehsilId: 'teh_faisalabad_city', districtId: 'dist_faisalabad' },
          { id: 'uc_fsd_madina_town', name: 'Madina Town', code: 'MDT', tehsilId: 'teh_faisalabad_city', districtId: 'dist_faisalabad' },
          { id: 'uc_fsd_ghulam_muhammad', name: 'Ghulam Muhammad Abad', code: 'GMA', tehsilId: 'teh_faisalabad_city', districtId: 'dist_faisalabad' },
        ],
      },
      {
        id: 'teh_faisalabad_sadar',
        name: 'Faisalabad Sadar',
        code: 'FSD-SDR',
        districtId: 'dist_faisalabad',
        unionCouncils: [
          { id: 'uc_fsd_sitiana', name: 'Sitiana', code: 'STN', tehsilId: 'teh_faisalabad_sadar', districtId: 'dist_faisalabad' },
          { id: 'uc_fsd_lundianwala', name: 'Lundianwala', code: 'LND', tehsilId: 'teh_faisalabad_sadar', districtId: 'dist_faisalabad' },
        ],
      },
      {
        id: 'teh_faisalabad_jaranwala',
        name: 'Jaranwala',
        code: 'FSD-JRN',
        districtId: 'dist_faisalabad',
        unionCouncils: [
          { id: 'uc_fsd_jaranwala_city', name: 'Jaranwala City', code: 'JRC', tehsilId: 'teh_faisalabad_jaranwala', districtId: 'dist_faisalabad' },
          { id: 'uc_fsd_khurrianwala', name: 'Khurrianwala', code: 'KHR', tehsilId: 'teh_faisalabad_jaranwala', districtId: 'dist_faisalabad' },
          { id: 'uc_fsd_nandpur', name: 'Nandpur', code: 'NDP', tehsilId: 'teh_faisalabad_jaranwala', districtId: 'dist_faisalabad' },
        ],
      },
      {
        id: 'teh_faisalabad_tandlianwala',
        name: 'Tandlianwala',
        code: 'FSD-TDL',
        districtId: 'dist_faisalabad',
        unionCouncils: [
          { id: 'uc_fsd_tandlianwala_city', name: 'Tandlianwala City', code: 'TDC', tehsilId: 'teh_faisalabad_tandlianwala', districtId: 'dist_faisalabad' },
          { id: 'uc_fsd_buchiana', name: 'Buchiana', code: 'BCH', tehsilId: 'teh_faisalabad_tandlianwala', districtId: 'dist_faisalabad' },
        ],
      },
    ],
  },

  // ─── 3. RAWALPINDI ──────────────────────────────────────────────────
  {
    id: 'dist_rawalpindi',
    name: 'Rawalpindi',
    code: 'RWP',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_rawalpindi_city',
        name: 'Rawalpindi City',
        code: 'RWP-CTY',
        districtId: 'dist_rawalpindi',
        unionCouncils: [
          { id: 'uc_rwp_satellite_town', name: 'Satellite Town', code: 'STT', tehsilId: 'teh_rawalpindi_city', districtId: 'dist_rawalpindi' },
          { id: 'uc_rwp_committee_chowk', name: 'Committee Chowk', code: 'CMC', tehsilId: 'teh_rawalpindi_city', districtId: 'dist_rawalpindi' },
          { id: 'uc_rwp_sadiqabad', name: 'Sadiqabad', code: 'SQB', tehsilId: 'teh_rawalpindi_city', districtId: 'dist_rawalpindi' },
        ],
      },
      {
        id: 'teh_rawalpindi_gujar_khan',
        name: 'Gujar Khan',
        code: 'RWP-GJK',
        districtId: 'dist_rawalpindi',
        unionCouncils: [
          { id: 'uc_rwp_gujar_khan_city', name: 'Gujar Khan City', code: 'GJC', tehsilId: 'teh_rawalpindi_gujar_khan', districtId: 'dist_rawalpindi' },
          { id: 'uc_rwp_daultala', name: 'Daultala', code: 'DLT', tehsilId: 'teh_rawalpindi_gujar_khan', districtId: 'dist_rawalpindi' },
        ],
      },
      {
        id: 'teh_rawalpindi_taxila',
        name: 'Taxila',
        code: 'RWP-TXL',
        districtId: 'dist_rawalpindi',
        unionCouncils: [
          { id: 'uc_rwp_taxila_city', name: 'Taxila City', code: 'TXC', tehsilId: 'teh_rawalpindi_taxila', districtId: 'dist_rawalpindi' },
          { id: 'uc_rwp_wah_cantt', name: 'Wah Cantt', code: 'WAH', tehsilId: 'teh_rawalpindi_taxila', districtId: 'dist_rawalpindi' },
        ],
      },
      {
        id: 'teh_rawalpindi_kahuta',
        name: 'Kahuta',
        code: 'RWP-KHT',
        districtId: 'dist_rawalpindi',
        unionCouncils: [
          { id: 'uc_rwp_kahuta_city', name: 'Kahuta City', code: 'KHC', tehsilId: 'teh_rawalpindi_kahuta', districtId: 'dist_rawalpindi' },
          { id: 'uc_rwp_humak', name: 'Humak', code: 'HMK', tehsilId: 'teh_rawalpindi_kahuta', districtId: 'dist_rawalpindi' },
        ],
      },
    ],
  },

  // ─── 4. MULTAN ──────────────────────────────────────────────────────
  {
    id: 'dist_multan',
    name: 'Multan',
    code: 'MLT',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_multan_city',
        name: 'Multan City',
        code: 'MLT-CTY',
        districtId: 'dist_multan',
        unionCouncils: [
          { id: 'uc_mlt_shah_rukn_e_alam', name: 'Shah Rukn-e-Alam', code: 'SRA', tehsilId: 'teh_multan_city', districtId: 'dist_multan' },
          { id: 'uc_mlt_mumtazabad', name: 'Mumtazabad', code: 'MMT', tehsilId: 'teh_multan_city', districtId: 'dist_multan' },
          { id: 'uc_mlt_gulgasht', name: 'Gulgasht Colony', code: 'GGC', tehsilId: 'teh_multan_city', districtId: 'dist_multan' },
        ],
      },
      {
        id: 'teh_multan_sadar',
        name: 'Multan Sadar',
        code: 'MLT-SDR',
        districtId: 'dist_multan',
        unionCouncils: [
          { id: 'uc_mlt_bosan', name: 'Bosan', code: 'BSN', tehsilId: 'teh_multan_sadar', districtId: 'dist_multan' },
          { id: 'uc_mlt_shujaabad', name: 'Shujaabad', code: 'SHJ', tehsilId: 'teh_multan_sadar', districtId: 'dist_multan' },
        ],
      },
      {
        id: 'teh_multan_shujabad',
        name: 'Shujabad',
        code: 'MLT-SHJ',
        districtId: 'dist_multan',
        unionCouncils: [
          { id: 'uc_mlt_shujabad_city', name: 'Shujabad City', code: 'SJC', tehsilId: 'teh_multan_shujabad', districtId: 'dist_multan' },
          { id: 'uc_mlt_jalalpur_pirwala', name: 'Jalalpur Pirwala', code: 'JPW', tehsilId: 'teh_multan_shujabad', districtId: 'dist_multan' },
        ],
      },
    ],
  },

  // ─── 5. GUJRANWALA ──────────────────────────────────────────────────
  {
    id: 'dist_gujranwala',
    name: 'Gujranwala',
    code: 'GRW',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_gujranwala_city',
        name: 'Gujranwala City',
        code: 'GRW-CTY',
        districtId: 'dist_gujranwala',
        unionCouncils: [
          { id: 'uc_grw_satellite_town', name: 'Satellite Town', code: 'STT', tehsilId: 'teh_gujranwala_city', districtId: 'dist_gujranwala' },
          { id: 'uc_grw_civil_lines', name: 'Civil Lines', code: 'CVL', tehsilId: 'teh_gujranwala_city', districtId: 'dist_gujranwala' },
          { id: 'uc_grw_model_town', name: 'Model Town', code: 'MDT', tehsilId: 'teh_gujranwala_city', districtId: 'dist_gujranwala' },
        ],
      },
      {
        id: 'teh_gujranwala_sadar',
        name: 'Gujranwala Sadar',
        code: 'GRW-SDR',
        districtId: 'dist_gujranwala',
        unionCouncils: [
          { id: 'uc_grw_aroop', name: 'Aroop', code: 'ARP', tehsilId: 'teh_gujranwala_sadar', districtId: 'dist_gujranwala' },
          { id: 'uc_grw_eminabad', name: 'Eminabad', code: 'EMN', tehsilId: 'teh_gujranwala_sadar', districtId: 'dist_gujranwala' },
        ],
      },
      {
        id: 'teh_gujranwala_kamoke',
        name: 'Kamoke',
        code: 'GRW-KMK',
        districtId: 'dist_gujranwala',
        unionCouncils: [
          { id: 'uc_grw_kamoke_city', name: 'Kamoke City', code: 'KMC', tehsilId: 'teh_gujranwala_kamoke', districtId: 'dist_gujranwala' },
          { id: 'uc_grw_noshera_virkan', name: 'Noshera Virkan', code: 'NSV', tehsilId: 'teh_gujranwala_kamoke', districtId: 'dist_gujranwala' },
        ],
      },
      {
        id: 'teh_gujranwala_wazirabad',
        name: 'Wazirabad',
        code: 'GRW-WZR',
        districtId: 'dist_gujranwala',
        unionCouncils: [
          { id: 'uc_grw_wazirabad_city', name: 'Wazirabad City', code: 'WZC', tehsilId: 'teh_gujranwala_wazirabad', districtId: 'dist_gujranwala' },
          { id: 'uc_grw_ali_pur_chattha', name: 'Ali Pur Chattha', code: 'APC', tehsilId: 'teh_gujranwala_wazirabad', districtId: 'dist_gujranwala' },
        ],
      },
    ],
  },

  // ─── 6. SARGODHA ────────────────────────────────────────────────────
  {
    id: 'dist_sargodha',
    name: 'Sargodha',
    code: 'SGD',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_sargodha_city',
        name: 'Sargodha',
        code: 'SGD-CTY',
        districtId: 'dist_sargodha',
        unionCouncils: [
          { id: 'uc_sgd_satellite_town', name: 'Satellite Town', code: 'STT', tehsilId: 'teh_sargodha_city', districtId: 'dist_sargodha' },
          { id: 'uc_sgd_block_no5', name: 'Block No. 5', code: 'BK5', tehsilId: 'teh_sargodha_city', districtId: 'dist_sargodha' },
          { id: 'uc_sgd_cantt', name: 'Sargodha Cantt', code: 'SCT', tehsilId: 'teh_sargodha_city', districtId: 'dist_sargodha' },
        ],
      },
      {
        id: 'teh_sargodha_bhalwal',
        name: 'Bhalwal',
        code: 'SGD-BHL',
        districtId: 'dist_sargodha',
        unionCouncils: [
          { id: 'uc_sgd_bhalwal_city', name: 'Bhalwal City', code: 'BHC', tehsilId: 'teh_sargodha_bhalwal', districtId: 'dist_sargodha' },
          { id: 'uc_sgd_farooqa', name: 'Farooqa', code: 'FRQ', tehsilId: 'teh_sargodha_bhalwal', districtId: 'dist_sargodha' },
        ],
      },
      {
        id: 'teh_sargodha_shahpur',
        name: 'Shahpur',
        code: 'SGD-SHP',
        districtId: 'dist_sargodha',
        unionCouncils: [
          { id: 'uc_sgd_shahpur_city', name: 'Shahpur City', code: 'SHC', tehsilId: 'teh_sargodha_shahpur', districtId: 'dist_sargodha' },
          { id: 'uc_sgd_sahiwal_sgd', name: 'Sahiwal (Sargodha)', code: 'SWS', tehsilId: 'teh_sargodha_shahpur', districtId: 'dist_sargodha' },
        ],
      },
      {
        id: 'teh_sargodha_sillanwali',
        name: 'Sillanwali',
        code: 'SGD-SLW',
        districtId: 'dist_sargodha',
        unionCouncils: [
          { id: 'uc_sgd_sillanwali_city', name: 'Sillanwali City', code: 'SLC', tehsilId: 'teh_sargodha_sillanwali', districtId: 'dist_sargodha' },
          { id: 'uc_sgd_kot_momin', name: 'Kot Momin', code: 'KTM', tehsilId: 'teh_sargodha_sillanwali', districtId: 'dist_sargodha' },
        ],
      },
    ],
  },

  // ─── 7. SIALKOT ─────────────────────────────────────────────────────
  {
    id: 'dist_sialkot',
    name: 'Sialkot',
    code: 'SKT',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_sialkot_city',
        name: 'Sialkot',
        code: 'SKT-CTY',
        districtId: 'dist_sialkot',
        unionCouncils: [
          { id: 'uc_skt_cantt', name: 'Sialkot Cantt', code: 'SCT', tehsilId: 'teh_sialkot_city', districtId: 'dist_sialkot' },
          { id: 'uc_skt_paris_road', name: 'Paris Road', code: 'PRS', tehsilId: 'teh_sialkot_city', districtId: 'dist_sialkot' },
          { id: 'uc_skt_rangpura', name: 'Rangpura', code: 'RGP', tehsilId: 'teh_sialkot_city', districtId: 'dist_sialkot' },
        ],
      },
      {
        id: 'teh_sialkot_daska',
        name: 'Daska',
        code: 'SKT-DSK',
        districtId: 'dist_sialkot',
        unionCouncils: [
          { id: 'uc_skt_daska_city', name: 'Daska City', code: 'DSC', tehsilId: 'teh_sialkot_daska', districtId: 'dist_sialkot' },
          { id: 'uc_skt_sambrial', name: 'Sambrial', code: 'SMB', tehsilId: 'teh_sialkot_daska', districtId: 'dist_sialkot' },
        ],
      },
      {
        id: 'teh_sialkot_pasrur',
        name: 'Pasrur',
        code: 'SKT-PSR',
        districtId: 'dist_sialkot',
        unionCouncils: [
          { id: 'uc_skt_pasrur_city', name: 'Pasrur City', code: 'PSC', tehsilId: 'teh_sialkot_pasrur', districtId: 'dist_sialkot' },
          { id: 'uc_skt_chawinda', name: 'Chawinda', code: 'CHW', tehsilId: 'teh_sialkot_pasrur', districtId: 'dist_sialkot' },
        ],
      },
    ],
  },

  // ─── 8. BAHAWALPUR ──────────────────────────────────────────────────
  {
    id: 'dist_bahawalpur',
    name: 'Bahawalpur',
    code: 'BWP',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_bahawalpur_city',
        name: 'Bahawalpur City',
        code: 'BWP-CTY',
        districtId: 'dist_bahawalpur',
        unionCouncils: [
          { id: 'uc_bwp_model_town', name: 'Model Town B', code: 'MTB', tehsilId: 'teh_bahawalpur_city', districtId: 'dist_bahawalpur' },
          { id: 'uc_bwp_satellite_town', name: 'Satellite Town', code: 'STT', tehsilId: 'teh_bahawalpur_city', districtId: 'dist_bahawalpur' },
          { id: 'uc_bwp_farid_gate', name: 'Farid Gate', code: 'FRG', tehsilId: 'teh_bahawalpur_city', districtId: 'dist_bahawalpur' },
        ],
      },
      {
        id: 'teh_bahawalpur_sadar',
        name: 'Bahawalpur Sadar',
        code: 'BWP-SDR',
        districtId: 'dist_bahawalpur',
        unionCouncils: [
          { id: 'uc_bwp_hasilpur', name: 'Hasilpur', code: 'HSP', tehsilId: 'teh_bahawalpur_sadar', districtId: 'dist_bahawalpur' },
          { id: 'uc_bwp_head_rajkan', name: 'Head Rajkan', code: 'HRJ', tehsilId: 'teh_bahawalpur_sadar', districtId: 'dist_bahawalpur' },
        ],
      },
      {
        id: 'teh_bahawalpur_khairpur_tamewali',
        name: 'Khairpur Tamewali',
        code: 'BWP-KPT',
        districtId: 'dist_bahawalpur',
        unionCouncils: [
          { id: 'uc_bwp_khairpur_tamewali_city', name: 'Khairpur Tamewali City', code: 'KTC', tehsilId: 'teh_bahawalpur_khairpur_tamewali', districtId: 'dist_bahawalpur' },
          { id: 'uc_bwp_samma_satta', name: 'Samma Satta', code: 'SMS', tehsilId: 'teh_bahawalpur_khairpur_tamewali', districtId: 'dist_bahawalpur' },
        ],
      },
      {
        id: 'teh_bahawalpur_ahmedpur_east',
        name: 'Ahmed Pur East',
        code: 'BWP-APE',
        districtId: 'dist_bahawalpur',
        unionCouncils: [
          { id: 'uc_bwp_ahmedpur_east_city', name: 'Ahmed Pur East City', code: 'AEC', tehsilId: 'teh_bahawalpur_ahmedpur_east', districtId: 'dist_bahawalpur' },
          { id: 'uc_bwp_uch_sharif', name: 'Uch Sharif', code: 'UCH', tehsilId: 'teh_bahawalpur_ahmedpur_east', districtId: 'dist_bahawalpur' },
        ],
      },
    ],
  },

  // ─── 9. SAHIWAL ─────────────────────────────────────────────────────
  {
    id: 'dist_sahiwal',
    name: 'Sahiwal',
    code: 'SWL',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_sahiwal_city',
        name: 'Sahiwal',
        code: 'SWL-CTY',
        districtId: 'dist_sahiwal',
        unionCouncils: [
          { id: 'uc_swl_farid_town', name: 'Farid Town', code: 'FRT', tehsilId: 'teh_sahiwal_city', districtId: 'dist_sahiwal' },
          { id: 'uc_swl_noor_shah', name: 'Noor Shah', code: 'NRS', tehsilId: 'teh_sahiwal_city', districtId: 'dist_sahiwal' },
          { id: 'uc_swl_high_court_road', name: 'High Court Road', code: 'HCR', tehsilId: 'teh_sahiwal_city', districtId: 'dist_sahiwal' },
        ],
      },
      {
        id: 'teh_sahiwal_chichawatni',
        name: 'Chichawatni',
        code: 'SWL-CHC',
        districtId: 'dist_sahiwal',
        unionCouncils: [
          { id: 'uc_swl_chichawatni_city', name: 'Chichawatni City', code: 'CHC', tehsilId: 'teh_sahiwal_chichawatni', districtId: 'dist_sahiwal' },
          { id: 'uc_swl_harappa', name: 'Harappa', code: 'HRP', tehsilId: 'teh_sahiwal_chichawatni', districtId: 'dist_sahiwal' },
        ],
      },
    ],
  },

  // ─── 10. RAHIM YAR KHAN ────────────────────────────────────────────
  {
    id: 'dist_rahim_yar_khan',
    name: 'Rahim Yar Khan',
    code: 'RYK',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_ryk_city',
        name: 'Rahim Yar Khan',
        code: 'RYK-CTY',
        districtId: 'dist_rahim_yar_khan',
        unionCouncils: [
          { id: 'uc_ryk_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_ryk_city', districtId: 'dist_rahim_yar_khan' },
          { id: 'uc_ryk_khanpur_road', name: 'Khanpur Road', code: 'KPR', tehsilId: 'teh_ryk_city', districtId: 'dist_rahim_yar_khan' },
        ],
      },
      {
        id: 'teh_ryk_sadiqabad',
        name: 'Sadiqabad',
        code: 'RYK-SDB',
        districtId: 'dist_rahim_yar_khan',
        unionCouncils: [
          { id: 'uc_ryk_sadiqabad_city', name: 'Sadiqabad City', code: 'SDC', tehsilId: 'teh_ryk_sadiqabad', districtId: 'dist_rahim_yar_khan' },
          { id: 'uc_ryk_bhong', name: 'Bhong', code: 'BHG', tehsilId: 'teh_ryk_sadiqabad', districtId: 'dist_rahim_yar_khan' },
        ],
      },
      {
        id: 'teh_ryk_khanpur',
        name: 'Khanpur',
        code: 'RYK-KNP',
        districtId: 'dist_rahim_yar_khan',
        unionCouncils: [
          { id: 'uc_ryk_khanpur_city', name: 'Khanpur City', code: 'KNC', tehsilId: 'teh_ryk_khanpur', districtId: 'dist_rahim_yar_khan' },
          { id: 'uc_ryk_liaquatpur', name: 'Liaquatpur', code: 'LQP', tehsilId: 'teh_ryk_khanpur', districtId: 'dist_rahim_yar_khan' },
        ],
      },
    ],
  },

  // ─── 11. SHEIKHUPURA ───────────────────────────────────────────────
  {
    id: 'dist_sheikhupura',
    name: 'Sheikhupura',
    code: 'SHP',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_sheikhupura_city',
        name: 'Sheikhupura',
        code: 'SHP-CTY',
        districtId: 'dist_sheikhupura',
        unionCouncils: [
          { id: 'uc_shp_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_sheikhupura_city', districtId: 'dist_sheikhupura' },
          { id: 'uc_shp_farooqabad', name: 'Farooqabad', code: 'FRB', tehsilId: 'teh_sheikhupura_city', districtId: 'dist_sheikhupura' },
          { id: 'uc_shp_khanqah_dogran', name: 'Khanqah Dogran', code: 'KDG', tehsilId: 'teh_sheikhupura_city', districtId: 'dist_sheikhupura' },
        ],
      },
      {
        id: 'teh_sheikhupura_ferozewala',
        name: 'Ferozewala',
        code: 'SHP-FZW',
        districtId: 'dist_sheikhupura',
        unionCouncils: [
          { id: 'uc_shp_ferozewala_city', name: 'Ferozewala City', code: 'FZC', tehsilId: 'teh_sheikhupura_ferozewala', districtId: 'dist_sheikhupura' },
          { id: 'uc_shp_sharaqpur', name: 'Sharaqpur', code: 'SQP', tehsilId: 'teh_sheikhupura_ferozewala', districtId: 'dist_sheikhupura' },
        ],
      },
      {
        id: 'teh_sheikhupura_muridke',
        name: 'Muridke',
        code: 'SHP-MRD',
        districtId: 'dist_sheikhupura',
        unionCouncils: [
          { id: 'uc_shp_muridke_city', name: 'Muridke City', code: 'MRC', tehsilId: 'teh_sheikhupura_muridke', districtId: 'dist_sheikhupura' },
          { id: 'uc_shp_narang_mandi', name: 'Narang Mandi', code: 'NRM', tehsilId: 'teh_sheikhupura_muridke', districtId: 'dist_sheikhupura' },
        ],
      },
      {
        id: 'teh_sheikhupura_safdarabad',
        name: 'Safdarabad',
        code: 'SHP-SFD',
        districtId: 'dist_sheikhupura',
        unionCouncils: [
          { id: 'uc_shp_safdarabad_city', name: 'Safdarabad City', code: 'SFC', tehsilId: 'teh_sheikhupura_safdarabad', districtId: 'dist_sheikhupura' },
          { id: 'uc_shp_mandiala', name: 'Mandiala', code: 'MDL', tehsilId: 'teh_sheikhupura_safdarabad', districtId: 'dist_sheikhupura' },
        ],
      },
    ],
  },

  // ─── 12. JHANG ──────────────────────────────────────────────────────
  {
    id: 'dist_jhang',
    name: 'Jhang',
    code: 'JHG',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_jhang_city',
        name: 'Jhang',
        code: 'JHG-CTY',
        districtId: 'dist_jhang',
        unionCouncils: [
          { id: 'uc_jhg_jhang_city', name: 'Jhang City', code: 'JGC', tehsilId: 'teh_jhang_city', districtId: 'dist_jhang' },
          { id: 'uc_jhg_shah_jewna', name: 'Shah Jewna', code: 'SJW', tehsilId: 'teh_jhang_city', districtId: 'dist_jhang' },
        ],
      },
      {
        id: 'teh_jhang_shorkot',
        name: 'Shorkot',
        code: 'JHG-SHK',
        districtId: 'dist_jhang',
        unionCouncils: [
          { id: 'uc_jhg_shorkot_city', name: 'Shorkot City', code: 'SKC', tehsilId: 'teh_jhang_shorkot', districtId: 'dist_jhang' },
          { id: 'uc_jhg_garh_maharaja', name: 'Garh Maharaja', code: 'GRM', tehsilId: 'teh_jhang_shorkot', districtId: 'dist_jhang' },
        ],
      },
      {
        id: 'teh_jhang_athara_hazari',
        name: 'Athara Hazari',
        code: 'JHG-ATH',
        districtId: 'dist_jhang',
        unionCouncils: [
          { id: 'uc_jhg_athara_hazari_city', name: 'Athara Hazari City', code: 'AHC', tehsilId: 'teh_jhang_athara_hazari', districtId: 'dist_jhang' },
          { id: 'uc_jhg_haveli_bahadur_shah', name: 'Haveli Bahadur Shah', code: 'HBS', tehsilId: 'teh_jhang_athara_hazari', districtId: 'dist_jhang' },
        ],
      },
    ],
  },

  // ─── 13. DERA GHAZI KHAN ───────────────────────────────────────────
  {
    id: 'dist_dera_ghazi_khan',
    name: 'Dera Ghazi Khan',
    code: 'DGK',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_dgk_city',
        name: 'Dera Ghazi Khan',
        code: 'DGK-CTY',
        districtId: 'dist_dera_ghazi_khan',
        unionCouncils: [
          { id: 'uc_dgk_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_dgk_city', districtId: 'dist_dera_ghazi_khan' },
          { id: 'uc_dgk_choti_zareen', name: 'Choti Zareen', code: 'CTZ', tehsilId: 'teh_dgk_city', districtId: 'dist_dera_ghazi_khan' },
        ],
      },
      {
        id: 'teh_dgk_taunsa',
        name: 'Taunsa Sharif',
        code: 'DGK-TNS',
        districtId: 'dist_dera_ghazi_khan',
        unionCouncils: [
          { id: 'uc_dgk_taunsa_city', name: 'Taunsa City', code: 'TNC', tehsilId: 'teh_dgk_taunsa', districtId: 'dist_dera_ghazi_khan' },
          { id: 'uc_dgk_vehova', name: 'Vehova', code: 'VHV', tehsilId: 'teh_dgk_taunsa', districtId: 'dist_dera_ghazi_khan' },
        ],
      },
      {
        id: 'teh_dgk_kot_chutta',
        name: 'Kot Chutta',
        code: 'DGK-KTC',
        districtId: 'dist_dera_ghazi_khan',
        unionCouncils: [
          { id: 'uc_dgk_kot_chutta_city', name: 'Kot Chutta City', code: 'KCC', tehsilId: 'teh_dgk_kot_chutta', districtId: 'dist_dera_ghazi_khan' },
          { id: 'uc_dgk_barthi', name: 'Barthi', code: 'BRT', tehsilId: 'teh_dgk_kot_chutta', districtId: 'dist_dera_ghazi_khan' },
        ],
      },
    ],
  },

  // ─── 14. GUJRAT ─────────────────────────────────────────────────────
  {
    id: 'dist_gujrat',
    name: 'Gujrat',
    code: 'GJT',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_gujrat_city',
        name: 'Gujrat',
        code: 'GJT-CTY',
        districtId: 'dist_gujrat',
        unionCouncils: [
          { id: 'uc_gjt_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_gujrat_city', districtId: 'dist_gujrat' },
          { id: 'uc_gjt_civil_lines', name: 'Civil Lines', code: 'CVL', tehsilId: 'teh_gujrat_city', districtId: 'dist_gujrat' },
          { id: 'uc_gjt_jalalpur_jattan', name: 'Jalalpur Jattan', code: 'JJT', tehsilId: 'teh_gujrat_city', districtId: 'dist_gujrat' },
        ],
      },
      {
        id: 'teh_gujrat_kharian',
        name: 'Kharian',
        code: 'GJT-KHR',
        districtId: 'dist_gujrat',
        unionCouncils: [
          { id: 'uc_gjt_kharian_city', name: 'Kharian City', code: 'KHC', tehsilId: 'teh_gujrat_kharian', districtId: 'dist_gujrat' },
          { id: 'uc_gjt_dinga', name: 'Dinga', code: 'DNG', tehsilId: 'teh_gujrat_kharian', districtId: 'dist_gujrat' },
        ],
      },
      {
        id: 'teh_gujrat_sarai_alamgir',
        name: 'Sarai Alamgir',
        code: 'GJT-SAG',
        districtId: 'dist_gujrat',
        unionCouncils: [
          { id: 'uc_gjt_sarai_alamgir_city', name: 'Sarai Alamgir City', code: 'SAC', tehsilId: 'teh_gujrat_sarai_alamgir', districtId: 'dist_gujrat' },
          { id: 'uc_gjt_lalamusa', name: 'Lalamusa', code: 'LLM', tehsilId: 'teh_gujrat_sarai_alamgir', districtId: 'dist_gujrat' },
        ],
      },
    ],
  },

  // ─── 15. KASUR ──────────────────────────────────────────────────────
  {
    id: 'dist_kasur',
    name: 'Kasur',
    code: 'KSR',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_kasur_city',
        name: 'Kasur',
        code: 'KSR-CTY',
        districtId: 'dist_kasur',
        unionCouncils: [
          { id: 'uc_ksr_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_kasur_city', districtId: 'dist_kasur' },
          { id: 'uc_ksr_allahabad', name: 'Allahabad', code: 'ALB', tehsilId: 'teh_kasur_city', districtId: 'dist_kasur' },
        ],
      },
      {
        id: 'teh_kasur_pattoki',
        name: 'Pattoki',
        code: 'KSR-PTK',
        districtId: 'dist_kasur',
        unionCouncils: [
          { id: 'uc_ksr_pattoki_city', name: 'Pattoki City', code: 'PTC', tehsilId: 'teh_kasur_pattoki', districtId: 'dist_kasur' },
          { id: 'uc_ksr_phool_nagar', name: 'Phool Nagar', code: 'PHN', tehsilId: 'teh_kasur_pattoki', districtId: 'dist_kasur' },
        ],
      },
      {
        id: 'teh_kasur_chunian',
        name: 'Chunian',
        code: 'KSR-CHN',
        districtId: 'dist_kasur',
        unionCouncils: [
          { id: 'uc_ksr_chunian_city', name: 'Chunian City', code: 'CHC', tehsilId: 'teh_kasur_chunian', districtId: 'dist_kasur' },
          { id: 'uc_ksr_kanganpur', name: 'Kanganpur', code: 'KGP', tehsilId: 'teh_kasur_chunian', districtId: 'dist_kasur' },
        ],
      },
      {
        id: 'teh_kasur_kot_radha_kishan',
        name: 'Kot Radha Kishan',
        code: 'KSR-KRK',
        districtId: 'dist_kasur',
        unionCouncils: [
          { id: 'uc_ksr_kot_radha_kishan_city', name: 'Kot Radha Kishan City', code: 'KRC', tehsilId: 'teh_kasur_kot_radha_kishan', districtId: 'dist_kasur' },
          { id: 'uc_ksr_raja_jang', name: 'Raja Jang', code: 'RJJ', tehsilId: 'teh_kasur_kot_radha_kishan', districtId: 'dist_kasur' },
        ],
      },
    ],
  },

  // ─── 16. OKARA ──────────────────────────────────────────────────────
  {
    id: 'dist_okara',
    name: 'Okara',
    code: 'OKR',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_okara_city',
        name: 'Okara',
        code: 'OKR-CTY',
        districtId: 'dist_okara',
        unionCouncils: [
          { id: 'uc_okr_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_okara_city', districtId: 'dist_okara' },
          { id: 'uc_okr_hujra_shah_muqeem', name: 'Hujra Shah Muqeem', code: 'HSM', tehsilId: 'teh_okara_city', districtId: 'dist_okara' },
        ],
      },
      {
        id: 'teh_okara_depalpur',
        name: 'Depalpur',
        code: 'OKR-DPL',
        districtId: 'dist_okara',
        unionCouncils: [
          { id: 'uc_okr_depalpur_city', name: 'Depalpur City', code: 'DPC', tehsilId: 'teh_okara_depalpur', districtId: 'dist_okara' },
          { id: 'uc_okr_basirpur', name: 'Basirpur', code: 'BSP', tehsilId: 'teh_okara_depalpur', districtId: 'dist_okara' },
        ],
      },
      {
        id: 'teh_okara_renala_khurd',
        name: 'Renala Khurd',
        code: 'OKR-RNK',
        districtId: 'dist_okara',
        unionCouncils: [
          { id: 'uc_okr_renala_khurd_city', name: 'Renala Khurd City', code: 'RKC', tehsilId: 'teh_okara_renala_khurd', districtId: 'dist_okara' },
          { id: 'uc_okr_gogera', name: 'Gogera', code: 'GGR', tehsilId: 'teh_okara_renala_khurd', districtId: 'dist_okara' },
        ],
      },
    ],
  },

  // ─── 17. VEHARI ─────────────────────────────────────────────────────
  {
    id: 'dist_vehari',
    name: 'Vehari',
    code: 'VHR',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_vehari_city',
        name: 'Vehari',
        code: 'VHR-CTY',
        districtId: 'dist_vehari',
        unionCouncils: [
          { id: 'uc_vhr_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_vehari_city', districtId: 'dist_vehari' },
          { id: 'uc_vhr_tibba_sultanpur', name: 'Tibba Sultanpur', code: 'TBS', tehsilId: 'teh_vehari_city', districtId: 'dist_vehari' },
        ],
      },
      {
        id: 'teh_vehari_burewala',
        name: 'Burewala',
        code: 'VHR-BRW',
        districtId: 'dist_vehari',
        unionCouncils: [
          { id: 'uc_vhr_burewala_city', name: 'Burewala City', code: 'BWC', tehsilId: 'teh_vehari_burewala', districtId: 'dist_vehari' },
          { id: 'uc_vhr_gaggo_mandi', name: 'Gaggo Mandi', code: 'GGM', tehsilId: 'teh_vehari_burewala', districtId: 'dist_vehari' },
        ],
      },
      {
        id: 'teh_vehari_mailsi',
        name: 'Mailsi',
        code: 'VHR-MLS',
        districtId: 'dist_vehari',
        unionCouncils: [
          { id: 'uc_vhr_mailsi_city', name: 'Mailsi City', code: 'MLC', tehsilId: 'teh_vehari_mailsi', districtId: 'dist_vehari' },
          { id: 'uc_vhr_luddan', name: 'Luddan', code: 'LDD', tehsilId: 'teh_vehari_mailsi', districtId: 'dist_vehari' },
        ],
      },
    ],
  },

  // ─── 18. MUZAFFARGARH ───────────────────────────────────────────────
  {
    id: 'dist_muzaffargarh',
    name: 'Muzaffargarh',
    code: 'MZG',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_muzaffargarh_city',
        name: 'Muzaffargarh',
        code: 'MZG-CTY',
        districtId: 'dist_muzaffargarh',
        unionCouncils: [
          { id: 'uc_mzg_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_muzaffargarh_city', districtId: 'dist_muzaffargarh' },
          { id: 'uc_mzg_shah_jamal', name: 'Shah Jamal', code: 'SJM', tehsilId: 'teh_muzaffargarh_city', districtId: 'dist_muzaffargarh' },
        ],
      },
      {
        id: 'teh_muzaffargarh_kot_addu',
        name: 'Kot Addu',
        code: 'MZG-KTA',
        districtId: 'dist_muzaffargarh',
        unionCouncils: [
          { id: 'uc_mzg_kot_addu_city', name: 'Kot Addu City', code: 'KAC', tehsilId: 'teh_muzaffargarh_kot_addu', districtId: 'dist_muzaffargarh' },
          { id: 'uc_mzg_chowk_sarwar_shaheed', name: 'Chowk Sarwar Shaheed', code: 'CSS', tehsilId: 'teh_muzaffargarh_kot_addu', districtId: 'dist_muzaffargarh' },
        ],
      },
      {
        id: 'teh_muzaffargarh_alipur',
        name: 'Alipur',
        code: 'MZG-ALP',
        districtId: 'dist_muzaffargarh',
        unionCouncils: [
          { id: 'uc_mzg_alipur_city', name: 'Alipur City', code: 'ALC', tehsilId: 'teh_muzaffargarh_alipur', districtId: 'dist_muzaffargarh' },
          { id: 'uc_mzg_sanawan', name: 'Sanawan', code: 'SNW', tehsilId: 'teh_muzaffargarh_alipur', districtId: 'dist_muzaffargarh' },
        ],
      },
      {
        id: 'teh_muzaffargarh_jatoi',
        name: 'Jatoi',
        code: 'MZG-JTI',
        districtId: 'dist_muzaffargarh',
        unionCouncils: [
          { id: 'uc_mzg_jatoi_city', name: 'Jatoi City', code: 'JTC', tehsilId: 'teh_muzaffargarh_jatoi', districtId: 'dist_muzaffargarh' },
          { id: 'uc_mzg_rohillanwali', name: 'Rohillanwali', code: 'RHW', tehsilId: 'teh_muzaffargarh_jatoi', districtId: 'dist_muzaffargarh' },
        ],
      },
    ],
  },

  // ─── 19. KHANEWAL ───────────────────────────────────────────────────
  {
    id: 'dist_khanewal',
    name: 'Khanewal',
    code: 'KHW',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_khanewal_city',
        name: 'Khanewal',
        code: 'KHW-CTY',
        districtId: 'dist_khanewal',
        unionCouncils: [
          { id: 'uc_khw_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_khanewal_city', districtId: 'dist_khanewal' },
          { id: 'uc_khw_thatta_sadiqabad', name: 'Thatta Sadiqabad', code: 'TSD', tehsilId: 'teh_khanewal_city', districtId: 'dist_khanewal' },
        ],
      },
      {
        id: 'teh_khanewal_mian_channu',
        name: 'Mian Channu',
        code: 'KHW-MCN',
        districtId: 'dist_khanewal',
        unionCouncils: [
          { id: 'uc_khw_mian_channu_city', name: 'Mian Channu City', code: 'MCC', tehsilId: 'teh_khanewal_mian_channu', districtId: 'dist_khanewal' },
          { id: 'uc_khw_tulamba', name: 'Tulamba', code: 'TLB', tehsilId: 'teh_khanewal_mian_channu', districtId: 'dist_khanewal' },
        ],
      },
      {
        id: 'teh_khanewal_kabirwala',
        name: 'Kabirwala',
        code: 'KHW-KBW',
        districtId: 'dist_khanewal',
        unionCouncils: [
          { id: 'uc_khw_kabirwala_city', name: 'Kabirwala City', code: 'KBC', tehsilId: 'teh_khanewal_kabirwala', districtId: 'dist_khanewal' },
          { id: 'uc_khw_nawan_shehr', name: 'Nawan Shehr', code: 'NWS', tehsilId: 'teh_khanewal_kabirwala', districtId: 'dist_khanewal' },
        ],
      },
      {
        id: 'teh_khanewal_jahanian',
        name: 'Jahanian',
        code: 'KHW-JHN',
        districtId: 'dist_khanewal',
        unionCouncils: [
          { id: 'uc_khw_jahanian_city', name: 'Jahanian City', code: 'JHC', tehsilId: 'teh_khanewal_jahanian', districtId: 'dist_khanewal' },
          { id: 'uc_khw_abdul_hakim', name: 'Abdul Hakim', code: 'ABH', tehsilId: 'teh_khanewal_jahanian', districtId: 'dist_khanewal' },
        ],
      },
    ],
  },

  // ─── 20. MIANWALI ───────────────────────────────────────────────────
  {
    id: 'dist_mianwali',
    name: 'Mianwali',
    code: 'MWL',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_mianwali_city',
        name: 'Mianwali',
        code: 'MWL-CTY',
        districtId: 'dist_mianwali',
        unionCouncils: [
          { id: 'uc_mwl_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_mianwali_city', districtId: 'dist_mianwali' },
          { id: 'uc_mwl_daud_khel', name: 'Daud Khel', code: 'DDK', tehsilId: 'teh_mianwali_city', districtId: 'dist_mianwali' },
        ],
      },
      {
        id: 'teh_mianwali_piplan',
        name: 'Piplan',
        code: 'MWL-PPL',
        districtId: 'dist_mianwali',
        unionCouncils: [
          { id: 'uc_mwl_piplan_city', name: 'Piplan City', code: 'PPC', tehsilId: 'teh_mianwali_piplan', districtId: 'dist_mianwali' },
          { id: 'uc_mwl_wan_bhachran', name: 'Wan Bhachran', code: 'WBR', tehsilId: 'teh_mianwali_piplan', districtId: 'dist_mianwali' },
        ],
      },
      {
        id: 'teh_mianwali_isa_khel',
        name: 'Isa Khel',
        code: 'MWL-ISK',
        districtId: 'dist_mianwali',
        unionCouncils: [
          { id: 'uc_mwl_isa_khel_city', name: 'Isa Khel City', code: 'ISC', tehsilId: 'teh_mianwali_isa_khel', districtId: 'dist_mianwali' },
          { id: 'uc_mwl_kalabagh', name: 'Kalabagh', code: 'KLB', tehsilId: 'teh_mianwali_isa_khel', districtId: 'dist_mianwali' },
        ],
      },
    ],
  },

  // ─── 21. BAHAWALNAGAR ───────────────────────────────────────────────
  {
    id: 'dist_bahawalnagar',
    name: 'Bahawalnagar',
    code: 'BWN',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_bahawalnagar_city',
        name: 'Bahawalnagar',
        code: 'BWN-CTY',
        districtId: 'dist_bahawalnagar',
        unionCouncils: [
          { id: 'uc_bwn_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_bahawalnagar_city', districtId: 'dist_bahawalnagar' },
          { id: 'uc_bwn_faqirwali', name: 'Faqirwali', code: 'FQW', tehsilId: 'teh_bahawalnagar_city', districtId: 'dist_bahawalnagar' },
        ],
      },
      {
        id: 'teh_bahawalnagar_haroonabad',
        name: 'Haroonabad',
        code: 'BWN-HRN',
        districtId: 'dist_bahawalnagar',
        unionCouncils: [
          { id: 'uc_bwn_haroonabad_city', name: 'Haroonabad City', code: 'HRC', tehsilId: 'teh_bahawalnagar_haroonabad', districtId: 'dist_bahawalnagar' },
          { id: 'uc_bwn_dahranwala', name: 'Dahranwala', code: 'DHW', tehsilId: 'teh_bahawalnagar_haroonabad', districtId: 'dist_bahawalnagar' },
        ],
      },
      {
        id: 'teh_bahawalnagar_fortabbas',
        name: 'Fort Abbas',
        code: 'BWN-FTA',
        districtId: 'dist_bahawalnagar',
        unionCouncils: [
          { id: 'uc_bwn_fortabbas_city', name: 'Fort Abbas City', code: 'FAC', tehsilId: 'teh_bahawalnagar_fortabbas', districtId: 'dist_bahawalnagar' },
          { id: 'uc_bwn_marot', name: 'Marot', code: 'MRT', tehsilId: 'teh_bahawalnagar_fortabbas', districtId: 'dist_bahawalnagar' },
        ],
      },
      {
        id: 'teh_bahawalnagar_chishtian',
        name: 'Chishtian',
        code: 'BWN-CST',
        districtId: 'dist_bahawalnagar',
        unionCouncils: [
          { id: 'uc_bwn_chishtian_city', name: 'Chishtian City', code: 'CSC', tehsilId: 'teh_bahawalnagar_chishtian', districtId: 'dist_bahawalnagar' },
          { id: 'uc_bwn_minchinabad', name: 'Minchinabad', code: 'MNB', tehsilId: 'teh_bahawalnagar_chishtian', districtId: 'dist_bahawalnagar' },
        ],
      },
    ],
  },

  // ─── 22. TOBA TEK SINGH ────────────────────────────────────────────
  {
    id: 'dist_toba_tek_singh',
    name: 'Toba Tek Singh',
    code: 'TTS',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_tts_city',
        name: 'Toba Tek Singh',
        code: 'TTS-CTY',
        districtId: 'dist_toba_tek_singh',
        unionCouncils: [
          { id: 'uc_tts_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_tts_city', districtId: 'dist_toba_tek_singh' },
          { id: 'uc_tts_rajana', name: 'Rajana', code: 'RJN', tehsilId: 'teh_tts_city', districtId: 'dist_toba_tek_singh' },
        ],
      },
      {
        id: 'teh_tts_gojra',
        name: 'Gojra',
        code: 'TTS-GJR',
        districtId: 'dist_toba_tek_singh',
        unionCouncils: [
          { id: 'uc_tts_gojra_city', name: 'Gojra City', code: 'GJC', tehsilId: 'teh_tts_gojra', districtId: 'dist_toba_tek_singh' },
          { id: 'uc_tts_pir_mahal', name: 'Pir Mahal', code: 'PRM', tehsilId: 'teh_tts_gojra', districtId: 'dist_toba_tek_singh' },
        ],
      },
      {
        id: 'teh_tts_kamalia',
        name: 'Kamalia',
        code: 'TTS-KML',
        districtId: 'dist_toba_tek_singh',
        unionCouncils: [
          { id: 'uc_tts_kamalia_city', name: 'Kamalia City', code: 'KMC', tehsilId: 'teh_tts_kamalia', districtId: 'dist_toba_tek_singh' },
          { id: 'uc_tts_chak_no_337', name: 'Chak No. 337', code: 'C37', tehsilId: 'teh_tts_kamalia', districtId: 'dist_toba_tek_singh' },
        ],
      },
    ],
  },

  // ─── 23. ATTOCK ─────────────────────────────────────────────────────
  {
    id: 'dist_attock',
    name: 'Attock',
    code: 'ATK',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_attock_city',
        name: 'Attock',
        code: 'ATK-CTY',
        districtId: 'dist_attock',
        unionCouncils: [
          { id: 'uc_atk_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_attock_city', districtId: 'dist_attock' },
          { id: 'uc_atk_attock_cantt', name: 'Attock Cantt', code: 'ACT', tehsilId: 'teh_attock_city', districtId: 'dist_attock' },
        ],
      },
      {
        id: 'teh_attock_hazro',
        name: 'Hazro',
        code: 'ATK-HZR',
        districtId: 'dist_attock',
        unionCouncils: [
          { id: 'uc_atk_hazro_city', name: 'Hazro City', code: 'HZC', tehsilId: 'teh_attock_hazro', districtId: 'dist_attock' },
          { id: 'uc_atk_kamra', name: 'Kamra', code: 'KMR', tehsilId: 'teh_attock_hazro', districtId: 'dist_attock' },
        ],
      },
      {
        id: 'teh_attock_fateh_jang',
        name: 'Fateh Jang',
        code: 'ATK-FTJ',
        districtId: 'dist_attock',
        unionCouncils: [
          { id: 'uc_atk_fateh_jang_city', name: 'Fateh Jang City', code: 'FJC', tehsilId: 'teh_attock_fateh_jang', districtId: 'dist_attock' },
          { id: 'uc_atk_jand', name: 'Jand', code: 'JND', tehsilId: 'teh_attock_fateh_jang', districtId: 'dist_attock' },
        ],
      },
      {
        id: 'teh_attock_pindi_gheb',
        name: 'Pindi Gheb',
        code: 'ATK-PGH',
        districtId: 'dist_attock',
        unionCouncils: [
          { id: 'uc_atk_pindi_gheb_city', name: 'Pindi Gheb City', code: 'PGC', tehsilId: 'teh_attock_pindi_gheb', districtId: 'dist_attock' },
          { id: 'uc_atk_basal', name: 'Basal', code: 'BSL', tehsilId: 'teh_attock_pindi_gheb', districtId: 'dist_attock' },
        ],
      },
    ],
  },

  // ─── 24. JHELUM ─────────────────────────────────────────────────────
  {
    id: 'dist_jhelum',
    name: 'Jhelum',
    code: 'JHL',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_jhelum_city',
        name: 'Jhelum',
        code: 'JHL-CTY',
        districtId: 'dist_jhelum',
        unionCouncils: [
          { id: 'uc_jhl_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_jhelum_city', districtId: 'dist_jhelum' },
          { id: 'uc_jhl_sarai_alamgir', name: 'Jhelum Cantt', code: 'JCT', tehsilId: 'teh_jhelum_city', districtId: 'dist_jhelum' },
        ],
      },
      {
        id: 'teh_jhelum_pind_dadan_khan',
        name: 'Pind Dadan Khan',
        code: 'JHL-PDK',
        districtId: 'dist_jhelum',
        unionCouncils: [
          { id: 'uc_jhl_pind_dadan_khan_city', name: 'Pind Dadan Khan City', code: 'PDC', tehsilId: 'teh_jhelum_pind_dadan_khan', districtId: 'dist_jhelum' },
          { id: 'uc_jhl_lilla_town', name: 'Lilla Town', code: 'LLT', tehsilId: 'teh_jhelum_pind_dadan_khan', districtId: 'dist_jhelum' },
        ],
      },
      {
        id: 'teh_jhelum_sohawa',
        name: 'Sohawa',
        code: 'JHL-SHW',
        districtId: 'dist_jhelum',
        unionCouncils: [
          { id: 'uc_jhl_sohawa_city', name: 'Sohawa City', code: 'SWC', tehsilId: 'teh_jhelum_sohawa', districtId: 'dist_jhelum' },
          { id: 'uc_jhl_domeli', name: 'Domeli', code: 'DML', tehsilId: 'teh_jhelum_sohawa', districtId: 'dist_jhelum' },
        ],
      },
    ],
  },

  // ─── 25. CHAKWAL ────────────────────────────────────────────────────
  {
    id: 'dist_chakwal',
    name: 'Chakwal',
    code: 'CKW',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_chakwal_city',
        name: 'Chakwal',
        code: 'CKW-CTY',
        districtId: 'dist_chakwal',
        unionCouncils: [
          { id: 'uc_ckw_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_chakwal_city', districtId: 'dist_chakwal' },
          { id: 'uc_ckw_dhudial', name: 'Dhudial', code: 'DHD', tehsilId: 'teh_chakwal_city', districtId: 'dist_chakwal' },
        ],
      },
      {
        id: 'teh_chakwal_talagang',
        name: 'Talagang',
        code: 'CKW-TLG',
        districtId: 'dist_chakwal',
        unionCouncils: [
          { id: 'uc_ckw_talagang_city', name: 'Talagang City', code: 'TGC', tehsilId: 'teh_chakwal_talagang', districtId: 'dist_chakwal' },
          { id: 'uc_ckw_tamman', name: 'Tamman', code: 'TMN', tehsilId: 'teh_chakwal_talagang', districtId: 'dist_chakwal' },
        ],
      },
      {
        id: 'teh_chakwal_choa_saidan_shah',
        name: 'Choa Saidan Shah',
        code: 'CKW-CSS',
        districtId: 'dist_chakwal',
        unionCouncils: [
          { id: 'uc_ckw_choa_saidan_shah_city', name: 'Choa Saidan Shah City', code: 'CSC', tehsilId: 'teh_chakwal_choa_saidan_shah', districtId: 'dist_chakwal' },
          { id: 'uc_ckw_kallar_kahar', name: 'Kallar Kahar', code: 'KLK', tehsilId: 'teh_chakwal_choa_saidan_shah', districtId: 'dist_chakwal' },
        ],
      },
      {
        id: 'teh_chakwal_lawa',
        name: 'Lawa',
        code: 'CKW-LWA',
        districtId: 'dist_chakwal',
        unionCouncils: [
          { id: 'uc_ckw_lawa_city', name: 'Lawa City', code: 'LWC', tehsilId: 'teh_chakwal_lawa', districtId: 'dist_chakwal' },
          { id: 'uc_ckw_dulmial', name: 'Dulmial', code: 'DLM', tehsilId: 'teh_chakwal_lawa', districtId: 'dist_chakwal' },
        ],
      },
    ],
  },

  // ─── 26. NAROWAL ────────────────────────────────────────────────────
  {
    id: 'dist_narowal',
    name: 'Narowal',
    code: 'NRW',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_narowal_city',
        name: 'Narowal',
        code: 'NRW-CTY',
        districtId: 'dist_narowal',
        unionCouncils: [
          { id: 'uc_nrw_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_narowal_city', districtId: 'dist_narowal' },
          { id: 'uc_nrw_baddomalhi', name: 'Baddomalhi', code: 'BDM', tehsilId: 'teh_narowal_city', districtId: 'dist_narowal' },
        ],
      },
      {
        id: 'teh_narowal_shakargarh',
        name: 'Shakargarh',
        code: 'NRW-SKG',
        districtId: 'dist_narowal',
        unionCouncils: [
          { id: 'uc_nrw_shakargarh_city', name: 'Shakargarh City', code: 'SKC', tehsilId: 'teh_narowal_shakargarh', districtId: 'dist_narowal' },
          { id: 'uc_nrw_zafarwal', name: 'Zafarwal', code: 'ZFW', tehsilId: 'teh_narowal_shakargarh', districtId: 'dist_narowal' },
        ],
      },
    ],
  },

  // ─── 27. HAFIZABAD ──────────────────────────────────────────────────
  {
    id: 'dist_hafizabad',
    name: 'Hafizabad',
    code: 'HFZ',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_hafizabad_city',
        name: 'Hafizabad',
        code: 'HFZ-CTY',
        districtId: 'dist_hafizabad',
        unionCouncils: [
          { id: 'uc_hfz_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_hafizabad_city', districtId: 'dist_hafizabad' },
          { id: 'uc_hfz_vanike_tarar', name: 'Vanike Tarar', code: 'VNT', tehsilId: 'teh_hafizabad_city', districtId: 'dist_hafizabad' },
        ],
      },
      {
        id: 'teh_hafizabad_pindi_bhattian',
        name: 'Pindi Bhattian',
        code: 'HFZ-PBT',
        districtId: 'dist_hafizabad',
        unionCouncils: [
          { id: 'uc_hfz_pindi_bhattian_city', name: 'Pindi Bhattian City', code: 'PBC', tehsilId: 'teh_hafizabad_pindi_bhattian', districtId: 'dist_hafizabad' },
          { id: 'uc_hfz_jalalpur_bhattian', name: 'Jalalpur Bhattian', code: 'JPB', tehsilId: 'teh_hafizabad_pindi_bhattian', districtId: 'dist_hafizabad' },
        ],
      },
    ],
  },

  // ─── 28. MANDI BAHAUDDIN ───────────────────────────────────────────
  {
    id: 'dist_mandi_bahauddin',
    name: 'Mandi Bahauddin',
    code: 'MBD',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_mandi_bahauddin_city',
        name: 'Mandi Bahauddin',
        code: 'MBD-CTY',
        districtId: 'dist_mandi_bahauddin',
        unionCouncils: [
          { id: 'uc_mbd_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_mandi_bahauddin_city', districtId: 'dist_mandi_bahauddin' },
          { id: 'uc_mbd_qadir_pur_rawan', name: 'Qadir Pur Rawan', code: 'QPR', tehsilId: 'teh_mandi_bahauddin_city', districtId: 'dist_mandi_bahauddin' },
        ],
      },
      {
        id: 'teh_mandi_bahauddin_malakwal',
        name: 'Malakwal',
        code: 'MBD-MLK',
        districtId: 'dist_mandi_bahauddin',
        unionCouncils: [
          { id: 'uc_mbd_malakwal_city', name: 'Malakwal City', code: 'MKC', tehsilId: 'teh_mandi_bahauddin_malakwal', districtId: 'dist_mandi_bahauddin' },
          { id: 'uc_mbd_malikwal', name: 'Malikwal', code: 'MLW', tehsilId: 'teh_mandi_bahauddin_malakwal', districtId: 'dist_mandi_bahauddin' },
        ],
      },
      {
        id: 'teh_mandi_bahauddin_phalia',
        name: 'Phalia',
        code: 'MBD-PHL',
        districtId: 'dist_mandi_bahauddin',
        unionCouncils: [
          { id: 'uc_mbd_phalia_city', name: 'Phalia City', code: 'PHC', tehsilId: 'teh_mandi_bahauddin_phalia', districtId: 'dist_mandi_bahauddin' },
          { id: 'uc_mbd_makhad', name: 'Makhad', code: 'MKD', tehsilId: 'teh_mandi_bahauddin_phalia', districtId: 'dist_mandi_bahauddin' },
        ],
      },
    ],
  },

  // ─── 29. CHINIOT ────────────────────────────────────────────────────
  {
    id: 'dist_chiniot',
    name: 'Chiniot',
    code: 'CNT',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_chiniot_city',
        name: 'Chiniot',
        code: 'CNT-CTY',
        districtId: 'dist_chiniot',
        unionCouncils: [
          { id: 'uc_cnt_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_chiniot_city', districtId: 'dist_chiniot' },
          { id: 'uc_cnt_rajoa', name: 'Rajoa', code: 'RJA', tehsilId: 'teh_chiniot_city', districtId: 'dist_chiniot' },
        ],
      },
      {
        id: 'teh_chiniot_bhowana',
        name: 'Bhowana',
        code: 'CNT-BHW',
        districtId: 'dist_chiniot',
        unionCouncils: [
          { id: 'uc_cnt_bhowana_city', name: 'Bhowana City', code: 'BHC', tehsilId: 'teh_chiniot_bhowana', districtId: 'dist_chiniot' },
          { id: 'uc_cnt_langrana', name: 'Langrana', code: 'LGR', tehsilId: 'teh_chiniot_bhowana', districtId: 'dist_chiniot' },
        ],
      },
      {
        id: 'teh_chiniot_lalian',
        name: 'Lalian',
        code: 'CNT-LLN',
        districtId: 'dist_chiniot',
        unionCouncils: [
          { id: 'uc_cnt_lalian_city', name: 'Lalian City', code: 'LLC', tehsilId: 'teh_chiniot_lalian', districtId: 'dist_chiniot' },
          { id: 'uc_cnt_chenab_nagar', name: 'Chenab Nagar', code: 'CNG', tehsilId: 'teh_chiniot_lalian', districtId: 'dist_chiniot' },
        ],
      },
    ],
  },

  // ─── 30. BHAKKAR ────────────────────────────────────────────────────
  {
    id: 'dist_bhakkar',
    name: 'Bhakkar',
    code: 'BKR',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_bhakkar_city',
        name: 'Bhakkar',
        code: 'BKR-CTY',
        districtId: 'dist_bhakkar',
        unionCouncils: [
          { id: 'uc_bkr_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_bhakkar_city', districtId: 'dist_bhakkar' },
          { id: 'uc_bkr_kalaur_kot', name: 'Kalaur Kot', code: 'KLK', tehsilId: 'teh_bhakkar_city', districtId: 'dist_bhakkar' },
        ],
      },
      {
        id: 'teh_bhakkar_darya_khan',
        name: 'Darya Khan',
        code: 'BKR-DRK',
        districtId: 'dist_bhakkar',
        unionCouncils: [
          { id: 'uc_bkr_darya_khan_city', name: 'Darya Khan City', code: 'DKC', tehsilId: 'teh_bhakkar_darya_khan', districtId: 'dist_bhakkar' },
          { id: 'uc_bkr_dullewala', name: 'Dullewala', code: 'DLW', tehsilId: 'teh_bhakkar_darya_khan', districtId: 'dist_bhakkar' },
        ],
      },
      {
        id: 'teh_bhakkar_mankera',
        name: 'Mankera',
        code: 'BKR-MNK',
        districtId: 'dist_bhakkar',
        unionCouncils: [
          { id: 'uc_bkr_mankera_city', name: 'Mankera City', code: 'MKC', tehsilId: 'teh_bhakkar_mankera', districtId: 'dist_bhakkar' },
          { id: 'uc_bkr_behal', name: 'Behal', code: 'BHL', tehsilId: 'teh_bhakkar_mankera', districtId: 'dist_bhakkar' },
        ],
      },
    ],
  },

  // ─── 31. KHUSHAB ────────────────────────────────────────────────────
  {
    id: 'dist_khushab',
    name: 'Khushab',
    code: 'KSB',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_khushab_city',
        name: 'Khushab',
        code: 'KSB-CTY',
        districtId: 'dist_khushab',
        unionCouncils: [
          { id: 'uc_ksb_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_khushab_city', districtId: 'dist_khushab' },
          { id: 'uc_ksb_hadali', name: 'Hadali', code: 'HDL', tehsilId: 'teh_khushab_city', districtId: 'dist_khushab' },
        ],
      },
      {
        id: 'teh_khushab_noorpur_thal',
        name: 'Noorpur Thal',
        code: 'KSB-NPT',
        districtId: 'dist_khushab',
        unionCouncils: [
          { id: 'uc_ksb_noorpur_thal_city', name: 'Noorpur Thal City', code: 'NPC', tehsilId: 'teh_khushab_noorpur_thal', districtId: 'dist_khushab' },
          { id: 'uc_ksb_naushera', name: 'Naushera', code: 'NSR', tehsilId: 'teh_khushab_noorpur_thal', districtId: 'dist_khushab' },
        ],
      },
      {
        id: 'teh_khushab_quaidabad',
        name: 'Quaidabad',
        code: 'KSB-QDB',
        districtId: 'dist_khushab',
        unionCouncils: [
          { id: 'uc_ksb_quaidabad_city', name: 'Quaidabad City', code: 'QDC', tehsilId: 'teh_khushab_quaidabad', districtId: 'dist_khushab' },
          { id: 'uc_ksb_galyat', name: 'Galyat', code: 'GLT', tehsilId: 'teh_khushab_quaidabad', districtId: 'dist_khushab' },
        ],
      },
    ],
  },

  // ─── 32. LODHRAN ────────────────────────────────────────────────────
  {
    id: 'dist_lodhran',
    name: 'Lodhran',
    code: 'LDR',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_lodhran_city',
        name: 'Lodhran',
        code: 'LDR-CTY',
        districtId: 'dist_lodhran',
        unionCouncils: [
          { id: 'uc_ldr_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_lodhran_city', districtId: 'dist_lodhran' },
          { id: 'uc_ldr_jalla_jeem', name: 'Jalla Jeem', code: 'JLJ', tehsilId: 'teh_lodhran_city', districtId: 'dist_lodhran' },
        ],
      },
      {
        id: 'teh_lodhran_kahror_pacca',
        name: 'Kahror Pacca',
        code: 'LDR-KPC',
        districtId: 'dist_lodhran',
        unionCouncils: [
          { id: 'uc_ldr_kahror_pacca_city', name: 'Kahror Pacca City', code: 'KPC', tehsilId: 'teh_lodhran_kahror_pacca', districtId: 'dist_lodhran' },
          { id: 'uc_ldr_dhanot', name: 'Dhanot', code: 'DHN', tehsilId: 'teh_lodhran_kahror_pacca', districtId: 'dist_lodhran' },
        ],
      },
      {
        id: 'teh_lodhran_dunyapur',
        name: 'Dunyapur',
        code: 'LDR-DNP',
        districtId: 'dist_lodhran',
        unionCouncils: [
          { id: 'uc_ldr_dunyapur_city', name: 'Dunyapur City', code: 'DNC', tehsilId: 'teh_lodhran_dunyapur', districtId: 'dist_lodhran' },
          { id: 'uc_ldr_kehror_lal_esan', name: 'Kehror Lal Esan', code: 'KLE', tehsilId: 'teh_lodhran_dunyapur', districtId: 'dist_lodhran' },
        ],
      },
    ],
  },

  // ─── 33. LAYYAH ─────────────────────────────────────────────────────
  {
    id: 'dist_layyah',
    name: 'Layyah',
    code: 'LYH',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_layyah_city',
        name: 'Layyah',
        code: 'LYH-CTY',
        districtId: 'dist_layyah',
        unionCouncils: [
          { id: 'uc_lyh_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_layyah_city', districtId: 'dist_layyah' },
          { id: 'uc_lyh_chowk_azam', name: 'Chowk Azam', code: 'CHA', tehsilId: 'teh_layyah_city', districtId: 'dist_layyah' },
        ],
      },
      {
        id: 'teh_layyah_karor_lal_esan',
        name: 'Karor Lal Esan',
        code: 'LYH-KLE',
        districtId: 'dist_layyah',
        unionCouncils: [
          { id: 'uc_lyh_karor_city', name: 'Karor City', code: 'KRC', tehsilId: 'teh_layyah_karor_lal_esan', districtId: 'dist_layyah' },
          { id: 'uc_lyh_fatehpur', name: 'Fatehpur', code: 'FTP', tehsilId: 'teh_layyah_karor_lal_esan', districtId: 'dist_layyah' },
        ],
      },
      {
        id: 'teh_layyah_kot_sultan',
        name: 'Kot Sultan',
        code: 'LYH-KTS',
        districtId: 'dist_layyah',
        unionCouncils: [
          { id: 'uc_lyh_kot_sultan_city', name: 'Kot Sultan City', code: 'KSC', tehsilId: 'teh_layyah_kot_sultan', districtId: 'dist_layyah' },
          { id: 'uc_lyh_chaubara', name: 'Chaubara', code: 'CBR', tehsilId: 'teh_layyah_kot_sultan', districtId: 'dist_layyah' },
        ],
      },
    ],
  },

  // ─── 34. RAJANPUR ───────────────────────────────────────────────────
  {
    id: 'dist_rajanpur',
    name: 'Rajanpur',
    code: 'RJP',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_rajanpur_city',
        name: 'Rajanpur',
        code: 'RJP-CTY',
        districtId: 'dist_rajanpur',
        unionCouncils: [
          { id: 'uc_rjp_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_rajanpur_city', districtId: 'dist_rajanpur' },
          { id: 'uc_rjp_fazilpur', name: 'Fazilpur', code: 'FZP', tehsilId: 'teh_rajanpur_city', districtId: 'dist_rajanpur' },
        ],
      },
      {
        id: 'teh_rajanpur_rojhan',
        name: 'Rojhan',
        code: 'RJP-RJH',
        districtId: 'dist_rajanpur',
        unionCouncils: [
          { id: 'uc_rjp_rojhan_city', name: 'Rojhan City', code: 'RJC', tehsilId: 'teh_rajanpur_rojhan', districtId: 'dist_rajanpur' },
          { id: 'uc_rjp_kot_mithan', name: 'Kot Mithan', code: 'KTM', tehsilId: 'teh_rajanpur_rojhan', districtId: 'dist_rajanpur' },
        ],
      },
      {
        id: 'teh_rajanpur_jampur',
        name: 'Jampur',
        code: 'RJP-JMP',
        districtId: 'dist_rajanpur',
        unionCouncils: [
          { id: 'uc_rjp_jampur_city', name: 'Jampur City', code: 'JMC', tehsilId: 'teh_rajanpur_jampur', districtId: 'dist_rajanpur' },
          { id: 'uc_rjp_dajal', name: 'Dajal', code: 'DJL', tehsilId: 'teh_rajanpur_jampur', districtId: 'dist_rajanpur' },
        ],
      },
    ],
  },

  // ─── 35. NANKANA SAHIB ─────────────────────────────────────────────
  {
    id: 'dist_nankana_sahib',
    name: 'Nankana Sahib',
    code: 'NKS',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_nankana_sahib_city',
        name: 'Nankana Sahib',
        code: 'NKS-CTY',
        districtId: 'dist_nankana_sahib',
        unionCouncils: [
          { id: 'uc_nks_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_nankana_sahib_city', districtId: 'dist_nankana_sahib' },
          { id: 'uc_nks_warburton', name: 'Warburton', code: 'WBT', tehsilId: 'teh_nankana_sahib_city', districtId: 'dist_nankana_sahib' },
        ],
      },
      {
        id: 'teh_nankana_sahib_shahkot',
        name: 'Shahkot',
        code: 'NKS-SHK',
        districtId: 'dist_nankana_sahib',
        unionCouncils: [
          { id: 'uc_nks_shahkot_city', name: 'Shahkot City', code: 'SKC', tehsilId: 'teh_nankana_sahib_shahkot', districtId: 'dist_nankana_sahib' },
          { id: 'uc_nks_bucheki', name: 'Bucheki', code: 'BCK', tehsilId: 'teh_nankana_sahib_shahkot', districtId: 'dist_nankana_sahib' },
        ],
      },
      {
        id: 'teh_nankana_sahib_sangla_hill',
        name: 'Sangla Hill',
        code: 'NKS-SGH',
        districtId: 'dist_nankana_sahib',
        unionCouncils: [
          { id: 'uc_nks_sangla_hill_city', name: 'Sangla Hill City', code: 'SGC', tehsilId: 'teh_nankana_sahib_sangla_hill', districtId: 'dist_nankana_sahib' },
          { id: 'uc_nks_mandi_faizabad', name: 'Mandi Faizabad', code: 'MFB', tehsilId: 'teh_nankana_sahib_sangla_hill', districtId: 'dist_nankana_sahib' },
        ],
      },
    ],
  },

  // ─── 36. PAKPATTAN ──────────────────────────────────────────────────
  {
    id: 'dist_pakpattan',
    name: 'Pakpattan',
    code: 'PKP',
    province: 'Punjab',
    tehsils: [
      {
        id: 'teh_pakpattan_city',
        name: 'Pakpattan',
        code: 'PKP-CTY',
        districtId: 'dist_pakpattan',
        unionCouncils: [
          { id: 'uc_pkp_city_area', name: 'City Area', code: 'CTA', tehsilId: 'teh_pakpattan_city', districtId: 'dist_pakpattan' },
          { id: 'uc_pkp_qaboola', name: 'Qaboola', code: 'QBL', tehsilId: 'teh_pakpattan_city', districtId: 'dist_pakpattan' },
        ],
      },
      {
        id: 'teh_pakpattan_arifwala',
        name: 'Arifwala',
        code: 'PKP-ARF',
        districtId: 'dist_pakpattan',
        unionCouncils: [
          { id: 'uc_pkp_arifwala_city', name: 'Arifwala City', code: 'AFC', tehsilId: 'teh_pakpattan_arifwala', districtId: 'dist_pakpattan' },
          { id: 'uc_pkp_hotta', name: 'Hotta', code: 'HTA', tehsilId: 'teh_pakpattan_arifwala', districtId: 'dist_pakpattan' },
        ],
      },
    ],
  },
];

// ─── HELPER FUNCTIONS ──────────────────────────────────────────────────────────

/** Retrieve a flat list of all district names */
export function getDistrictNames(): string[] {
  return PUNJAB_DISTRICTS.map((d) => d.name);
}

/** Retrieve a district by its ID */
export function getDistrictById(id: string): District | undefined {
  return PUNJAB_DISTRICTS.find((d) => d.id === id);
}

/** Retrieve a district by its code */
export function getDistrictByCode(code: string): District | undefined {
  return PUNJAB_DISTRICTS.find((d) => d.code === code);
}

/** Retrieve tehsils for a given district ID */
export function getTehsilsByDistrictId(districtId: string) {
  const district = getDistrictById(districtId);
  return district?.tehsils ?? [];
}

/** Retrieve union councils for a given tehsil ID within a district */
export function getUnionCouncilsByTehsilId(districtId: string, tehsilId: string) {
  const tehsils = getTehsilsByDistrictId(districtId);
  const tehsil = tehsils.find((t) => t.id === tehsilId);
  return tehsil?.unionCouncils ?? [];
}

/** Get total counts for display */
export function getLocationStats() {
  let totalTehsils = 0;
  let totalUCs = 0;

  for (const district of PUNJAB_DISTRICTS) {
    totalTehsils += district.tehsils.length;
    for (const tehsil of district.tehsils) {
      totalUCs += tehsil.unionCouncils.length;
    }
  }

  return {
    totalDistricts: PUNJAB_DISTRICTS.length,
    totalTehsils,
    totalUnionCouncils: totalUCs,
  };
}
