import React, { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useTaskStore } from '../store/taskStore';
import { colors } from '../styles/colors';
import { Button } from '../components/shared/Button';

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return '☀️ Good morning';
  if (hour < 18) return '🌤️ Good afternoon';
  return '🌙 Good evening';
};

export const DashboardPage = () => {
  const user = useAuthStore(state => state.user);
  const logout = useAuthStore(state => state.logout);
  const { tasks, fetchTasks } = useTaskStore();

  useEffect(() => {
    if (user) {
      fetchTasks(user.uid);
    }
  }, [user]);

  const todayTasks = tasks.filter(task => {
    const today = new Date().toDateString();
    const taskDate = task.dueDate ? new Date(task.dueDate.seconds * 1000).toDateString() : null;
    return taskDate === today;
  });

  const completedTasks = todayTasks.filter(task => task.status === 'completed').length;
  const highPriorityTasks = todayTasks.filter(task => task.priority === 'high').length;

  const todaySchedule = [
    { time: '08:00 AM', subject: 'Mathematics', duration: '1.5 hours', location: 'Room 101' },
    { time: '10:00 AM', subject: 'Physics Lab', duration: '2 hours', location: 'Lab 3' },
    { time: '01:00 PM', subject: 'Lunch Break', duration: '1 hour', location: 'Cafeteria' },
    { time: '02:00 PM', subject: 'English Literature', duration: '1.5 hours', location: 'Room 204' },
  ];

  const upcomingDeadlines = [
    { subject: 'Chemistry Project', dueDate: 'Tomorrow', priority: 'high' },
    { subject: 'History Essay', dueDate: 'In 3 days', priority: 'medium' },
    { subject: 'Math Assignment', dueDate: 'In 5 days', priority: 'low' },
  ];

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const QuickShortcut = ({ icon, label, onClick, bgColor }) => (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        padding: '20px',
        backgroundColor: bgColor,
        color: colors.white,
        border: 'none',
        borderRadius: '12px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        minWidth: '100px',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.boxShadow = '0 12px 20px rgba(0,0,0,0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <span style={{ fontSize: '32px' }}>{icon}</span>
      <span style={{ fontSize: '12px', fontWeight: '600', textAlign: 'center' }}>{label}</span>
    </button>
  );

  const StatCard = ({ label, value, icon, bgColor }) => (
    <div style={{
      backgroundColor: bgColor,
      color: colors.white,
      padding: '20px',
      borderRadius: '12px',
      flex: 1,
      minWidth: '120px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    }}>
      <div style={{ fontSize: '24px', marginBottom: '8px' }}>{icon}</div>
      <div style={{ fontSize: '32px', fontWeight: '700', marginBottom: '4px' }}>{value}</div>
      <div style={{ fontSize: '13px', opacity: 0.95 }}>{label}</div>
    </div>
  );

  return (
    <div style={{ backgroundColor: colors.light, minHeight: '100vh' }}>
      {/* Header */}
      <div style={{
        backgroundColor: colors.white,
        padding: '24px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
      }}>
        <div>
          <h1 style={{ margin: '0 0 4px 0', fontSize: '28px', color: colors.dark }}>📚 StudyHub</h1>
          <p style={{ margin: '0', color: colors.gray500, fontSize: '14px' }}>
            {getGreeting()}, {user?.displayName?.split(' ')[0] || 'Student'}!
          </p>
        </div>
        <button
          onClick={handleLogout}
          style={{
            padding: '10px 20px',
            backgroundColor: colors.error,
            color: colors.white,
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '14px',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => e.target.style.opacity = '0.9'}
          onMouseLeave={(e) => e.target.style.opacity = '1'}
        >
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div style={{ padding: '32px', maxWidth: '1400px', margin: '0 auto' }}>
        {/* Date */}
        <div style={{ marginBottom: '24px' }}>
          <p style={{ color: colors.gray500, margin: '0', fontSize: '14px' }}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex',
          gap: '16px',
          marginBottom: '32px',
          overflowX: 'auto',
          paddingBottom: '8px',
        }}>
          <StatCard label="Tasks Today" value={todayTasks.length} icon="✓" bgColor={colors.primary} />
          <StatCard label="Completed" value={completedTasks} icon="🎯" bgColor={colors.success} />
          <StatCard label="High Priority" value={highPriorityTasks} icon="🔥" bgColor={colors.warning} />
          <StatCard label="Study Streak" value="7" icon="⭐" bgColor={colors.secondary} />
        </div>

        {/* Quick Access */}
        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ marginBottom: '16px', color: colors.dark }}>⚡ Quick Access</h2>
          <div style={{
            display: 'flex',
            gap: '12px',
            overflowX: 'auto',
            paddingBottom: '8px',
            flexWrap: 'wrap',
          }}>
            <QuickShortcut 
              icon="📝" 
              label="My Notes" 
              onClick={() => alert('📝 Notes feature coming soon!')}
              bgColor={colors.primary}
            />
            <QuickShortcut 
              icon="📊" 
              label="Quiz" 
              onClick={() => alert('📊 Quiz builder coming soon!')}
              bgColor={colors.secondary}
            />
            <QuickShortcut 
              icon="📧" 
              label="Email" 
              onClick={() => alert('📧 Email integration coming soon!')}
              bgColor={colors.warning}
            />
            <QuickShortcut 
              icon="📅" 
              label="Calendar" 
              onClick={() => alert('📅 Full calendar view coming soon!')}
              bgColor={colors.success}
            />
            <QuickShortcut 
              icon="⏱️" 
              label="Pomodoro" 
              onClick={() => alert('⏱️ Timer coming soon!')}
              bgColor={colors.error}
            />
            <QuickShortcut 
              icon="📚" 
              label="Resources" 
              onClick={() => alert('📚 Study resources coming soon!')}
              bgColor="#8B5A8E"
            />
          </div>
        </div>

        {/* Two Column Section */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '24px',
          marginBottom: '32px',
        }}>
          {/* Today's Schedule */}
          <div style={{
            backgroundColor: colors.white,
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          }}>
            <h2 style={{ marginTop: '0', marginBottom: '16px', color: colors.dark }}>📅 Today's Schedule</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {todaySchedule.length === 0 ? (
                <p style={{ color: colors.gray500 }}>No classes scheduled today</p>
              ) : (
                todaySchedule.map((event, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '12px 16px',
                      borderLeft: `4px solid ${colors.primary}`,
                      backgroundColor: colors.light,
                      borderRadius: '8px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontWeight: '600', color: colors.dark }}>{event.subject}</span>
                      <span style={{ fontSize: '13px', color: colors.gray500, fontWeight: '600' }}>{event.time}</span>
                    </div>
                    <div style={{ fontSize: '13px', color: colors.gray500 }}>
                      {event.duration} • {event.location}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Upcoming Deadlines */}
          <div style={{
            backgroundColor: colors.white,
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          }}>
            <h2 style={{ marginTop: '0', marginBottom: '16px', color: colors.dark }}>⏰ Upcoming Deadlines</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {upcomingDeadlines.length === 0 ? (
                <p style={{ color: colors.gray500 }}>No upcoming deadlines</p>
              ) : (
                upcomingDeadlines.map((deadline, idx) => {
                  const borderColor = deadline.priority === 'high' ? colors.error :
                                     deadline.priority === 'medium' ? colors.warning :
                                     colors.success;
                  const badgeBg = deadline.priority === 'high' ? colors.error :
                                 deadline.priority === 'medium' ? colors.warning :
                                 colors.success;
                  
                  return (
                    <div
                      key={idx}
                      style={{
                        padding: '12px 16px',
                        borderLeft: `4px solid ${borderColor}`,
                        backgroundColor: colors.light,
                        borderRadius: '8px',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <span style={{ fontWeight: '600', color: colors.dark }}>{deadline.subject}</span>
                        <span style={{
                          fontSize: '11px',
                          padding: '4px 8px',
                          backgroundColor: badgeBg,
                          color: colors.white,
                          borderRadius: '4px',
                          fontWeight: '600',
                        }}>
                          {deadline.priority.toUpperCase()}
                        </span>
                      </div>
                      <div style={{ fontSize: '13px', color: colors.gray500 }}>
                        Due: {deadline.dueDate}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Today's Tasks */}
        <div style={{
          backgroundColor: colors.white,
          borderRadius: '16px',
          padding: '24px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h2 style={{ margin: '0', color: colors.dark }}>✓ Today's Tasks</h2>
            <Button size="sm">+ Add Task</Button>
          </div>
          
          {todayTasks.length === 0 ? (
            <p style={{ color: colors.gray500, margin: '0' }}>
              No tasks for today. Great job! 🎉
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {todayTasks.map(task => {
                const borderColor = task.priority === 'high' ? colors.error :
                                   task.priority === 'medium' ? colors.warning :
                                   colors.success;
                
                return (
                  <div
                    key={task.id}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: colors.light,
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      borderLeft: `4px solid ${borderColor}`,
                    }}
                  >
                    <input type="checkbox" style={{ cursor: 'pointer', width: '18px', height: '18px' }} />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: '600', margin: '0 0 4px 0', color: colors.dark }}>{task.title}</p>
                      <p style={{ fontSize: '12px', color: colors.gray500, margin: '0' }}>
                        {task.subject || 'No subject'} • {task.priority || 'medium'} priority
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};