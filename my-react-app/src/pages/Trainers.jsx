import React, { useState } from 'react';

const trainersData = [
  {
    id: 1,
    name: 'Ali Khan',
    role: 'Certified Fitness Coach',
    category: 'Weight Loss',
    experience: '6+ Years Experience',
    bio: 'Specializes in high-intensity interval training (HIIT), body transformation, and personalized weight-loss meal plans.',
    certifications: ['NASM Certified Personal Trainer', 'ACE Nutrition Specialist'],
    specialties: ['Fat Loss', 'HIIT', 'Metabolic Conditioning'],
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=500&auto=format&fit=crop&q=60',
    socials: { instagram: '#', linkedin: '#', whatsapp: '#' }
  },
  {
    id: 2,
    name: 'Ahmed Raza',
    role: 'Strength & Conditioning Specialist',
    category: 'Strength',
    experience: '8+ Years Experience',
    bio: 'Dedicated to helping athletes and powerlifters build raw strength, correct form, and break through personal strength plateaus.',
    certifications: ['CSCS Certified Strength Coach', 'USA Powerlifting Coach'],
    specialties: ['Powerlifting', 'Hypertrophy', 'Form Correction'],
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60',
    socials: { instagram: '#', linkedin: '#', whatsapp: '#' }
  },
  {
    id: 3,
    name: 'Sara Ahmed',
    role: 'Yoga & Mobility Instructor',
    category: 'Yoga',
    experience: '5+ Years Experience',
    bio: 'Focuses on posture improvement, active recovery, flexibility, and mindfulness practices for stress reduction.',
    certifications: ['RYT 500-Hour Yoga Teacher', 'Functional Range Conditioning'],
    specialties: ['Vinyasa Yoga', 'Joint Mobility', 'Core Stability'],
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=60',
    socials: { instagram: '#', linkedin: '#', whatsapp: '#' }
  }
];

export default function Trainers() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredTrainers = selectedCategory === 'All' 
    ? trainersData 
    : trainersData.filter(t => t.category === selectedCategory);

  return (
    <div style={styles.container}>
      {/* Hero Header */}
      <section style={styles.hero}>
        <h1 style={styles.title}>Meet Our Expert Trainers</h1>
        <p style={styles.subtitle}>
          Work with certified, world-class coaches committed to helping you reach your health and performance goals.
        </p>
      </section>

      {/* Filter Buttons */}
      <div style={styles.filterContainer}>
        {['All', 'Strength', 'Weight Loss', 'Yoga'].map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            style={{
              ...styles.filterBtn,
              ...(selectedCategory === category ? styles.activeFilterBtn : {})
            }}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Trainers Grid */}
      <div style={styles.grid}>
        {filteredTrainers.map((trainer) => (
          <div key={trainer.id} style={styles.card}>
            <div style={styles.imageWrapper}>
              <img src={trainer.image} alt={trainer.name} style={styles.image} />
              <span style={styles.experienceBadge}>{trainer.experience}</span>
            </div>

            <div style={styles.cardBody}>
              <h2 style={styles.trainerName}>{trainer.name}</h2>
              <p style={styles.trainerRole}>{trainer.role}</p>

              <p style={styles.bio}>{trainer.bio}</p>

              {/* Specialization Tags */}
              <div style={styles.tagGroup}>
                {trainer.specialties.map((spec, i) => (
                  <span key={i} style={styles.tag}>{spec}</span>
                ))}
              </div>

              {/* Certifications */}
              <div style={styles.certContainer}>
                <strong>Certifications:</strong>
                <ul style={styles.certList}>
                  {trainer.certifications.map((cert, idx) => (
                    <li key={idx}>✓ {cert}</li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button style={styles.bookBtn}>Book a Session</button>
            </div>
          </div>
        ))}
      </div>

      {/* Client Success Stories / Testimonials */}
      <section style={styles.testimonialSection}>
        <h2 style={styles.sectionTitle}>What Our Clients Say</h2>
        <div style={styles.testimonialGrid}>
          <div style={styles.testimonialCard}>
            <p style={styles.quote}>"Ali helped me drop 15kg in 4 months without losing energy. His workout plans are challenging but very effective!"</p>
            <strong>- Usman K.</strong>
          </div>
          <div style={styles.testimonialCard}>
            <p style={styles.quote}>"Ahmed fixed my deadlift technique and increased my strength safely. I highly recommend him for serious training."</p>
            <strong>- Hamza M.</strong>
          </div>
        </div>
      </section>
    </div>
  );
}

// Inline CSS Styles
const styles = {
  container: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '40px 20px',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    color: '#f3f4f6',
  },
  hero: {
    textAlign: 'center',
    marginBottom: '30px',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    marginBottom: '10px',
  },
  subtitle: {
    color: '#9ca3af',
    fontSize: '1.1rem',
    maxWidth: '650px',
    margin: '0 auto',
  },
  filterContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '12px',
    marginBottom: '40px',
    flexWrap: 'wrap',
  },
  filterBtn: {
    padding: '8px 20px',
    borderRadius: '20px',
    border: '1px solid #475569',
    backgroundColor: '#1e293b',
    color: '#94a3b8',
    cursor: 'pointer',
    fontSize: '0.95rem',
    transition: 'all 0.2s',
  },
  activeFilterBtn: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
    color: '#ffffff',
    fontWeight: 'bold',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
    gap: '30px',
    marginBottom: '60px',
  },
  card: {
    backgroundColor: '#1e293b',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)',
    display: 'flex',
    flexDirection: 'column',
  },
  imageWrapper: {
    position: 'relative',
    height: '240px',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  experienceBadge: {
    position: 'absolute',
    bottom: '12px',
    right: '12px',
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    color: '#60a5fa',
    padding: '4px 10px',
    borderRadius: '6px',
    fontSize: '0.8rem',
    fontWeight: '600',
  },
  cardBody: {
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
  },
  trainerName: {
    fontSize: '1.4rem',
    margin: '0 0 4px 0',
  },
  trainerRole: {
    color: '#38bdf8',
    fontSize: '0.95rem',
    margin: '0 0 12px 0',
    fontWeight: '500',
  },
  bio: {
    color: '#cbd5e1',
    fontSize: '0.9rem',
    lineHeight: '1.5',
    marginBottom: '16px',
  },
  tagGroup: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    marginBottom: '16px',
  },
  tag: {
    backgroundColor: '#0f172a',
    color: '#94a3b8',
    padding: '3px 8px',
    borderRadius: '4px',
    fontSize: '0.8rem',
  },
  certContainer: {
    fontSize: '0.85rem',
    color: '#cbd5e1',
    marginBottom: '20px',
    marginTop: 'auto',
  },
  certList: {
    listStyle: 'none',
    paddingLeft: '0',
    margin: '6px 0 0 0',
    color: '#9ca3af',
  },
  bookBtn: {
    width: '100%',
    padding: '10px',
    backgroundColor: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontWeight: 'bold',
    cursor: 'pointer',
    fontSize: '0.95rem',
  },
  testimonialSection: {
    backgroundColor: '#1e293b',
    borderRadius: '12px',
    padding: '30px',
  },
  sectionTitle: {
    fontSize: '1.5rem',
    marginBottom: '20px',
    textAlign: 'center',
  },
  testimonialGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '20px',
  },
  testimonialCard: {
    backgroundColor: '#0f172a',
    padding: '20px',
    borderRadius: '8px',
  },
  quote: {
    fontStyle: 'italic',
    color: '#cbd5e1',
    marginBottom: '10px',
    fontSize: '0.95rem',
  },
};