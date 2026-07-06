import React from 'react';
import { Document, Page, Text, View, StyleSheet, Image } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: { padding: 40, backgroundColor: '#ffffff', fontFamily: 'Helvetica' },
  header: { marginBottom: 20, borderBottom: '2px solid #1a1a2e', paddingBottom: 10 },
  name: { fontSize: 24, fontWeight: 'bold', color: '#1a1a2e' },
  title: { fontSize: 14, color: '#4a5568', marginTop: 4 },
  contactRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8, gap: 12 },
  contactText: { fontSize: 10, color: '#6b7280' },
  section: { marginTop: 16 },
  sectionTitle: { fontSize: 12, fontWeight: 'bold', color: '#1a1a2e', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 },
  summaryText: { fontSize: 10, color: '#374151', lineHeight: 1.5 },
  experienceItem: { marginBottom: 10 },
  company: { fontSize: 11, fontWeight: 'bold', color: '#1f2937' },
  role: { fontSize: 10, color: '#4b5563' },
  date: { fontSize: 9, color: '#6b7280' },
  description: { fontSize: 9, color: '#374151', marginTop: 2, lineHeight: 1.4 },
  skillBadge: { backgroundColor: '#f3f4f6', padding: '4px 8px', borderRadius: 4, marginRight: 4, marginBottom: 4 },
  skillText: { fontSize: 8, color: '#374151' },
  skillRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 },
  photo: { width: 80, height: 80, borderRadius: 40, marginBottom: 10 },
  certContainer: { flexDirection: 'row', marginBottom: 4 },
  certName: { fontSize: 10, fontWeight: 'bold', color: '#1f2937' },
  certIssuer: { fontSize: 9, color: '#4b5563' },
  certYear: { fontSize: 8, color: '#6b7280' },
  coverLetterBody: { fontSize: 10, color: '#374151', lineHeight: 1.6, marginTop: 4 },
});

const ResumePDF = ({ data, industry, coverLetterData, activeTab }) => {
  const getSummary = () => data?.summary || 'Professional with demonstrated success in delivering results and driving continuous improvement.';
  const clData = coverLetterData || {};

  // If cover letter is active, only render cover letter
  if (activeTab === 'cover-letter' && clData.body) {
    return (
      <Document>
        <Page size="A4" style={styles.page}>
          {/* Cover Letter Header */}
          <View style={styles.header}>
            <Text style={styles.name}>{data?.full_name || 'Your Name'}</Text>
            <Text style={styles.title}>Cover Letter</Text>
            <View style={styles.contactRow}>
              {data?.email && <Text style={styles.contactText}>{data.email}</Text>}
              {data?.phone && <Text style={styles.contactText}>• {data.phone}</Text>}
              {data?.address && <Text style={styles.contactText}>• {data.address}</Text>}
            </View>
          </View>

          {/* Cover Letter Body */}
          <View style={styles.section}>
            <Text style={styles.summaryText}>
              Dear {clData.recipient_name || 'Hiring Manager'},
            </Text>
            <View style={{ marginTop: 8 }}>
              {clData.body.split('\n\n').map((paragraph, idx) => (
                <Text key={idx} style={styles.coverLetterBody}>
                  {paragraph}
                </Text>
              ))}
            </View>
            <View style={{ marginTop: 16 }}>
              <Text style={styles.summaryText}>
                {clData.closing || 'Sincerely'},
              </Text>
              <Text style={{ ...styles.summaryText, marginTop: 6, fontWeight: 'bold' }}>
                {data?.full_name || 'Your Name'}
              </Text>
            </View>
          </View>
        </Page>
      </Document>
    );
  }

  // Resume PDF (with cover letter included at the end)
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          {data?.photo_url && <Image src={data.photo_url} style={styles.photo} />}
          <Text style={styles.name}>{data?.full_name || 'Your Name'}</Text>
          <Text style={styles.title}>{data?.title || 'Professional Resume'}</Text>
          <View style={styles.contactRow}>
            {data?.email && <Text style={styles.contactText}>{data.email}</Text>}
            {data?.phone && <Text style={styles.contactText}>• {data.phone}</Text>}
            {data?.address && <Text style={styles.contactText}>• {data.address}</Text>}
          </View>
        </View>

        {/* Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Professional Summary</Text>
          <Text style={styles.summaryText}>{getSummary()}</Text>
        </View>

        {/* Experience */}
        {data?.experience && data.experience.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Work Experience</Text>
            {data.experience.map((exp, idx) => (
              <View key={idx} style={styles.experienceItem}>
                <Text style={styles.company}>{exp.company || 'Company'}</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={styles.role}>{exp.title || 'Role'}</Text>
                  <Text style={styles.date}>{exp.startDate || ''} - {exp.endDate || 'Present'}</Text>
                </View>
                {exp.description && <Text style={styles.description}>{exp.description}</Text>}
              </View>
            ))}
          </View>
        )}

        {/* Education */}
        {data?.education && data.education.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Education</Text>
            {data.education.map((edu, idx) => (
              <View key={idx} style={{ marginBottom: 4 }}>
                <Text style={styles.company}>{edu.institution || 'Institution'}</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={styles.role}>{edu.degree || 'Degree'}</Text>
                  <Text style={styles.date}>{edu.year || ''}</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Skills */}
        {data?.skills && data.skills.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Skills</Text>
            <View style={styles.skillRow}>
              {data.skills.map((skill, idx) => (
                <View key={idx} style={styles.skillBadge}>
                  <Text style={styles.skillText}>{typeof skill === 'object' ? skill.name : skill}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Certifications - Text Only */}
        {data?.certifications && data.certifications.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Certifications</Text>
            {data.certifications.map((cert, idx) => (
              <View key={idx} style={styles.certContainer}>
                <Text style={styles.certName}>• {cert.name}</Text>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  {cert.issuer && <Text style={styles.certIssuer}>{cert.issuer}</Text>}
                  {cert.year && <Text style={styles.certYear}>{cert.year}</Text>}
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Languages */}
        {data?.languages && data.languages.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Languages</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {data.languages.map((lang, idx) => (
                <Text key={idx} style={{ fontSize: 9, color: '#374151' }}>
                  {typeof lang === 'object' ? lang.name : lang}
                  {lang.proficiency && ` (${lang.proficiency})`}
                </Text>
              ))}
            </View>
          </View>
        )}

        {/* Cover Letter (included at the end of resume PDF) */}
        {clData?.body && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Cover Letter</Text>
            <Text style={styles.summaryText}>
              Dear {clData.recipient_name || 'Hiring Manager'},
            </Text>
            {clData.body.split('\n\n').map((paragraph, idx) => (
              <Text key={idx} style={{ ...styles.summaryText, marginTop: 6 }}>
                {paragraph}
              </Text>
            ))}
            <Text style={{ ...styles.summaryText, marginTop: 12 }}>
              {clData.closing || 'Sincerely'},
            </Text>
            <Text style={{ ...styles.summaryText, marginTop: 6, fontWeight: 'bold' }}>
              {data?.full_name || 'Your Name'}
            </Text>
          </View>
        )}
      </Page>
    </Document>
  );
};

export default ResumePDF;