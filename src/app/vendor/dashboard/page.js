// src/app/vendor/dashboard/page.js
'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import { useAuth } from '../../../context/AuthContext';
import { useProductOrder } from '../../../context/ProductOrderContext';

export default function VendorDashboard() {
  const router = useRouter();
  const { currentUser, isVendor } = useAuth();
  const { orders, products } = useProductOrder();

  if (!currentUser || !isVendor) {
    return (
      <>
        <Header />
        <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
          <h2>Access Denied</h2>
          <p>This panel is restricted to approved Kikuubo vendors.</p>
          <Link href="/" className="btn btn-gold" style={{ marginTop: 20 }}>
            Go to Home
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  // Calculate Vendor specific statistics
  const vendorProducts = products.filter(p => p.vendor_id === currentUser.user_id);
  const activeProducts = vendorProducts.filter(p => p.status === 'active');
  const vendorOrders = orders.filter(o => o.vendor_id === currentUser.user_id);
  const pendingOrders = vendorOrders.filter(o => o.delivery_status === 'pending');
  
  // Total Revenue
  const totalRevenue = vendorOrders
    .filter(o => o.payment_status === 'paid')
    .reduce((sum, o) => sum + o.total_ugx, 0);

  return (
    <>
      <Header />
      
      <div className="container" style={styles.container}>
        <div style={styles.header} className="animate-fade">
          <span style={styles.tag}>VENDOR CONSOLE</span>
          <h1 style={styles.title}>Merchant Dashboard</h1>
          <p style={styles.subtitle}>Overview of shop performance, active listings, and client transactions.</p>
        </div>

        {/* Stats Grid */}
        <section style={styles.statsGrid} className="animate-slide">
          <div style={styles.statCard} className="glass-card">
            <span style={styles.statIcon}>💰</span>
            <div>
              <span style={styles.statLabel}>Total Earnings</span>
              <h3 style={styles.statVal}>{totalRevenue.toLocaleString()} UGX</h3>
            </div>
          </div>
          
          <div style={styles.statCard} className="glass-card">
            <span style={styles.statIcon}>📦</span>
            <div>
              <span style={styles.statLabel}>Orders Placed</span>
              <h3 style={styles.statVal}>{vendorOrders.length}</h3>
            </div>
          </div>

          <div style={styles.statCard} className="glass-card">
            <span style={styles.statIcon}>👗</span>
            <div>
              <span style={styles.statLabel}>Active Items</span>
              <h3 style={styles.statVal}>{activeProducts.length} / {vendorProducts.length}</h3>
            </div>
          </div>

          <div style={styles.statCard} className="glass-card">
            <span style={styles.statIcon}>⏳</span>
            <div>
              <span style={styles.statLabel}>Pending Fulfillments</span>
              <h3 style={styles.statVal}>{pendingOrders.length}</h3>
            </div>
          </div>
        </section>

        {/* Quick Actions & Recent Orders Grid */}
        <div style={styles.dashboardLayout} className="animate-slide dashboard-layout">
          
          {/* Quick Actions Panel */}
          <div style={styles.actionsPanel} className="glass-card">
            <h3 style={styles.panelTitle}>Quick Actions</h3>
            <div style={styles.actionBtns}>
              <Link href="/vendor/listings/new" className="btn btn-gold" style={styles.actionBtn}>
                ➕ List New Product
              </Link>
              <Link href="/vendor/listings" className="btn btn-secondary" style={styles.actionBtn}>
                👗 Manage Listings
              </Link>
              <Link href="/vendor/orders" className="btn btn-secondary" style={styles.actionBtn}>
                📦 View Incoming Orders
              </Link>
              <Link href="/vendor/profile" className="btn btn-secondary" style={styles.actionBtn}>
                🏪 Edit Shop Details
              </Link>
            </div>
          </div>

          {/* Pending Fulfillments Queue */}
          <div style={styles.queuePanel} className="glass-card">
            <div style={styles.panelHeader}>
              <h3 style={styles.panelTitle}>Pending Orders</h3>
              <Link href="/vendor/orders" style={styles.viewLink}>View all</Link>
            </div>

            {pendingOrders.length === 0 ? (
              <div style={styles.emptyQueue}>
                <span style={{ fontSize: '2rem' }}>🎉</span>
                <p style={{ marginTop: 8, fontSize: '0.9rem' }}>All caught up! No pending shipments left.</p>
              </div>
            ) : (
              <div style={styles.ordersQueue}>
                {pendingOrders.slice(0, 3).map(order => (
                  <div key={order.order_id} style={styles.queueItem} className="glass-card">
                    <div style={styles.queueLeft}>
                      <span style={styles.orderIdText}>Order #{order.order_id.slice(-6).toUpperCase()}</span>
                      <span style={styles.orderTotalText}>{order.total_ugx.toLocaleString()} UGX</span>
                    </div>
                    <div style={styles.queueRight}>
                      <span className="badge badge-gold">{order.payment_method.replace(/_/g, ' ')}</span>
                      <Link href="/vendor/orders" className="btn btn-gold" style={styles.manageBtn}>
                        Manage
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
      
      <Footer />
    </>
  );
}

const styles = {
  container: {
    paddingTop: 40,
    paddingBottom: 80
  },
  header: {
    textAlign: 'center',
    marginBottom: 48
  },
  tag: {
    fontSize: '0.75rem',
    fontWeight: '700',
    color: 'var(--gold-dark)',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    display: 'block',
    marginBottom: 8
  },
  title: {
    fontSize: '2.25rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    marginBottom: 12
  },
  subtitle: {
    fontSize: '1rem',
    color: 'var(--text-secondary)'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: 24,
    marginBottom: 48
  },
  statCard: {
    display: 'flex',
    alignItems: 'center',
    padding: 24,
    backgroundColor: 'var(--card-bg)',
    gap: 16,
    border: '1px solid var(--card-border)'
  },
  statIcon: {
    fontSize: '2rem'
  },
  statLabel: {
    fontSize: '0.8rem',
    fontWeight: '600',
    color: 'var(--text-muted)',
    display: 'block',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: 4
  },
  statVal: {
    fontSize: '1.25rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    margin: 0
  },
  dashboardLayout: {
    display: 'grid',
    gridTemplateColumns: '1fr 1.5fr',
    gap: 32,
    flexWrap: 'wrap'
  },
  actionsPanel: {
    padding: 28,
    backgroundColor: 'var(--card-bg)'
  },
  panelTitle: {
    fontSize: '1.15rem',
    fontWeight: '800',
    color: 'var(--text-primary)',
    marginBottom: 20,
    borderBottom: '1px solid var(--border)',
    paddingBottom: 12
  },
  actionBtns: {
    display: 'flex',
    flexDirection: 'column',
    gap: 14
  },
  actionBtn: {
    width: '100%',
    textAlign: 'center',
    justifyContent: 'center'
  },
  queuePanel: {
    padding: 28,
    backgroundColor: 'var(--card-bg)'
  },
  panelHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    borderBottom: '1px solid var(--border)',
    paddingBottom: 12,
    marginBottom: 20
  },
  viewLink: {
    fontSize: '0.85rem',
    color: 'var(--gold-dark)',
    fontWeight: '700'
  },
  emptyQueue: {
    textAlign: 'center',
    padding: '40px 16px',
    color: 'var(--text-secondary)'
  },
  ordersQueue: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16
  },
  queueItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'var(--background)'
  },
  queueLeft: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4
  },
  orderIdText: {
    fontSize: '0.9rem',
    fontWeight: '700',
    color: 'var(--text-primary)'
  },
  orderTotalText: {
    fontSize: '0.85rem',
    fontWeight: '700',
    color: 'var(--gold-dark)'
  },
  queueRight: {
    display: 'flex',
    alignItems: 'center',
    gap: 12
  },
  manageBtn: {
    padding: '6px 12px',
    fontSize: '0.8rem'
  }
};
