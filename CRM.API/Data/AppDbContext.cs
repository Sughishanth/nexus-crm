using CRM.API.Models;
using Microsoft.EntityFrameworkCore;

namespace CRM.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<User> Users { get; set; }
        public DbSet<Lead> Leads { get; set; }
        public DbSet<Customer> Customers { get; set; }
        public DbSet<Deal> Deals { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Unique constraints
            modelBuilder.Entity<User>()
                .HasIndex(u => u.Email)
                .IsUnique();

            // User -> Leads (one-to-many), no cascade delete
            modelBuilder.Entity<Lead>()
                .HasOne(l => l.AssignedUser)
                .WithMany(u => u.Leads)
                .HasForeignKey(l => l.AssignedUserId)
                .OnDelete(DeleteBehavior.SetNull);

            // Lead -> Customer (one-to-one)
            modelBuilder.Entity<Customer>()
                .HasOne(c => c.Lead)
                .WithOne(l => l.Customer)
                .HasForeignKey<Customer>(c => c.LeadId)
                .OnDelete(DeleteBehavior.SetNull);

            // Customer -> Deals (one-to-many)
            modelBuilder.Entity<Deal>()
                .HasOne(d => d.Customer)
                .WithMany(c => c.Deals)
                .HasForeignKey(d => d.CustomerId)
                .OnDelete(DeleteBehavior.Cascade);

            // User -> Deals (one-to-many), no cascade delete
            modelBuilder.Entity<Deal>()
                .HasOne(d => d.AssignedUser)
                .WithMany(u => u.Deals)
                .HasForeignKey(d => d.AssignedUserId)
                .OnDelete(DeleteBehavior.SetNull);

            // Decimal precision
            modelBuilder.Entity<Deal>()
                .Property(d => d.Amount)
                .HasColumnType("decimal(18,2)");
        }
    }
}
