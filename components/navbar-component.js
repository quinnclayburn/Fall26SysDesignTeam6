export default {
  name: 'navbar-component',
  template: /* html */ `
    <div class="site-chrome">
      <header class="site-header">
        <div class="brand">
          <h1>FIELDWORKS</h1>
          <p>Vehicle &amp; Equipment Maintenance</p>
        </div>
      </header>
      <nav class="site-nav" aria-label="Primary navigation">
        <router-link to="/assets">Assets</router-link>
        <router-link to="/assets/new">Register asset</router-link>
      </nav>
    </div>
  `,
};
