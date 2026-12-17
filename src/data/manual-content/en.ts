import type { ManualArticle } from "../manual";

type Entry = Omit<ManualArticle, "lang">;

const articles: Entry[] = [
  // ─── Getting started ──────────────────────────────────────────────────────
  {
    id: "setup",
    slug: "first-time-setup",
    category: "start",
    title: "Setting up Gedekt for the first time",
    description: "The order in which to set up departments, employees and your week pattern, so your first schedule is right.",
    sections: [
      {
        heading: "The menu",
        html: `<p>The menu is on the left: <span class="ui">Today</span>, <span class="ui">Schedule</span>, <span class="ui">Team</span>, <span class="ui">Hours</span>, <span class="ui">Requests</span> and <span class="ui">Settings</span>. On a computer you pick the pages within a group with the icons in the dark bar at the bottom. On a phone the menu is at the bottom and the rest is under <span class="ui">More</span>.</p>`,
      },
      {
        heading: "The order",
        html: `<ol>
<li><strong>Departments and functions</strong>: see <a href="/en/manual/departments-and-functions">Setting up departments and functions</a>.</li>
<li><strong>Locations</strong>, only if you work at more than one site: see <a href="/en/manual/locations">Working with several locations</a>.</li>
<li><strong>Employees</strong>: see <a href="/en/manual/add-employee">Adding an employee</a>.</li>
<li><strong>Week pattern</strong>: which shifts run every week and who is fixed on them. See <a href="/en/manual/fixed-shifts">Setting up your week pattern</a>.</li>
<li><strong>Settings</strong>: see <a href="/en/manual/choosing-settings">Choosing the main settings</a>.</li>
<li><strong>Your first schedule</strong>: see <a href="/en/manual/build-schedule">Building a weekly schedule</a>.</li>
</ol>`,
      },
      {
        heading: "A quicker start",
        html: `<p>While your business is still empty, <span class="ui">Today</span> offers a start sheet to download. Fill in your shifts and employees in the spreadsheet and upload it. Departments are created automatically. You first see what will be made and then confirm.</p>`,
      },
      {
        heading: "Getting started and help",
        html: `<p>The getting started card on <span class="ui">Today</span> walks you through the first steps and points at where to click. You can find them again under <span class="ui">Settings</span> → <span class="ui">Help</span>.</p>`,
      },
    ],
    related: ["settings", "departments", "today"],
  },
  {
    id: "today",
    slug: "today-page",
    category: "start",
    title: "Reading the Today page and arranging it",
    description: "See in ten seconds whether today is on track, fill open shifts, decide requests and put the cards in your own order.",
    path: ["Today"],
    sections: [
      {
        heading: "What you see",
        html: `<p>At the top one sentence says how today stands. The dial next to it runs from the first shift to the last: green has worked, pale is still to come, amber is missing. The number in the middle is how many of today's shifts are filled.</p>
<ul>
<li><strong>Open shift</strong>: a ticket with who is free and available. One press puts somebody on it; the team sees it once you publish.</li>
<li><strong>Timeline</strong>: who is working, who is still coming and who is late.</li>
<li><strong>Waiting for you</strong>: approve or decline requests right there.</li>
<li><strong>This week</strong>: the cover per day, and on a computer the whole month.</li>
</ul>`,
      },
      {
        heading: "Arranging it yourself",
        html: `<p>On a computer, press the arrange button next to the date. Drag the cards where you want them; every move is saved at once. The arrangement is only yours, and you can go back to the standard one.</p>`,
      },
    ],
    related: ["swaps-claims", "open-shifts", "notes"],
  },
  {
    id: "settings",
    slug: "choosing-settings",
    category: "start",
    title: "Choosing the main settings",
    description: "Which parts you use, how much you approve yourself, how employees give availability and where hours come from.",
    path: ["Settings", "Settings"],
    sections: [
      {
        heading: "How your business works",
        html: `<p>At the top of <span class="ui">Settings</span> plain sentences say how your business works. Click a marked answer to change it on the spot. Below are the same settings and the rest, each explained.</p>`,
      },
      {
        heading: "What you use",
        html: `<p>Switch parts on or off, such as vacation, <span class="ui">Hours tracking</span> and clocking with the phone. What is off disappears from the menu.</p>`,
      },
      {
        heading: "Requests and approval",
        html: `<ul>
<li><span class="ui">Claiming open shifts</span> and <span class="ui">Swaps and handoffs</span>: <span class="ui">I decide</span>, <span class="ui">Same function automatic</span> or <span class="ui">Always approved</span>.</li>
<li><span class="ui">Only own department/function can pick up shifts</span>.</li>
<li><span class="ui">Auto-confirm sick reports</span> (on by default), <span class="ui">Auto-approve vacation requests</span> and <span class="ui">Auto-approve hours corrections</span>.</li>
</ul>`,
      },
      {
        heading: "Entering availability",
        html: `<p>Choose <span class="ui">Time window</span> (a start and end time per day), <span class="ui">Per shift</span> (ticking shifts) or <span class="ui">Per department</span> (tapping the department per day). <span class="ui">Lock availability</span> fixes the weeks you are already scheduling.</p>`,
      },
      {
        heading: "Hours",
        html: `<p>Under <span class="ui">Where do hours come from?</span> choose <span class="ui">From the clock</span> or <span class="ui">From the schedule</span>. From the schedule, nobody clocks: once a published shift has ended, its planned hours count.</p>`,
      },
      {
        heading: "Advanced options",
        html: `<p>Here you find, among others, team chat, the scheduling rhythm, the scheduling engine, automatic scheduling, automatic offering, the availability reminder and the <span class="ui">Clock kiosk</span>.</p>`,
      },
    ],
    related: ["setup", "swaps-claims", "availability-admin"],
  },

  // ─── Staff ────────────────────────────────────────────────────────────────
  {
    id: "add-employee",
    slug: "add-employee",
    category: "staff",
    title: "Adding an employee",
    description: "Create a new employee, give them a department and function, and send an invitation to the app.",
    path: ["Team", "Employees"],
    sections: [
      {
        heading: "Step by step",
        html: `<ol>
<li>Go to <span class="ui">Team</span> → <span class="ui">Employees</span> and press <span class="ui">Add</span> (on a phone the round plus).</li>
<li>Fill in name, date of birth, e-mail and phone.</li>
<li>Optionally set <span class="ui">Min. contract hours per week</span> (empty means flex worker), the maximum days per week and the hourly rate.</li>
<li>Under <span class="ui">Departments and functions</span> choose where they work and as what. With several departments you can set days per department.</li>
<li>Save.</li>
</ol>`,
      },
      {
        heading: "The invitation",
        html: `<p>The invitation is sent straight away unless you switch that off. You can send it later from the profile, or to everyone at once with <span class="ui">Invite</span> above the list.</p>
<p>If the e-mail address already has a Gedekt login (they also work elsewhere), they get an invitation to accept, not a new password.</p>`,
      },
    ],
    related: ["manage-employee", "departments", "permissions"],
  },
  {
    id: "manage-employee",
    slug: "manage-employee",
    category: "staff",
    title: "Editing, deactivating or deleting an employee",
    description: "Change details and contract, reset a password, resend an invitation or end someone's employment.",
    path: ["Team", "Employees"],
    sections: [
      {
        heading: "Opening the profile",
        html: `<p>Everybody is a ring, per department: a dot is two hours, solid is planned this week, light still belongs to the contract. Click somebody and open their profile. Change details under <span class="ui">Profile and contract</span> and save.</p>`,
      },
      {
        heading: "Password and invitation",
        html: `<p>The profile lets you reset the password, resend the activation mail and the app links, and view the app as that employee.</p>`,
      },
      {
        heading: "Deactivate or delete",
        html: `<p>Deactivating takes someone out of planning and the kiosk and logs them out. Their planned shifts from today open up and their availability and fixed shifts are removed. Worked hours stay. Activating lets them log in again but does not bring those shifts back.</p>
<p>Deleting an employee for good cannot be undone. Deleting the account only removes the login.</p>`,
      },
    ],
    related: ["add-employee", "permissions", "documents"],
  },
  {
    id: "departments",
    slug: "departments-and-functions",
    category: "staff",
    title: "Setting up departments and functions",
    description: "Create departments such as Bar and Kitchen, order the functions and decide who can cover whom.",
    path: ["Team", "Departments"],
    sections: [
      {
        heading: "Adding a department",
        html: `<p>Go to <span class="ui">Team</span> → <span class="ui">Departments</span> and add a department. It needs at least one function before anyone can be scheduled in it.</p>`,
      },
      {
        heading: "Functions as boxes in each other",
        html: `<p>Functions are shown as boxes in each other, the highest outside: whoever is outside can also do the work inside. Click a function to rename it, move it up or down or give it permissions. The plus on a department adds a function.</p>
<p>A fill rule lets a function cover another function's shifts, within the same department.</p>`,
      },
      {
        heading: "Colour, location and deleting",
        html: `<p>The sliders button on a department has the colour, the location and <span class="ui">Delete department</span>. A department can only be deleted when no people or shifts belong to it; a function only when nobody holds it.</p>`,
      },
    ],
    related: ["shift-types", "add-employee", "permissions"],
  },
  {
    id: "permissions",
    slug: "permissions-and-roles",
    category: "staff",
    title: "Giving permissions: scheduler, approver, clock manager and admin",
    description: "Let a trusted employee build schedules or approve requests without full access, or make someone an admin.",
    path: ["Team", "Employees"],
    sections: [
      {
        heading: "Three permissions",
        html: `<ul>
<li><strong>May schedule</strong>: build and publish schedules without seeing pay or settings.</li>
<li><strong>May approve swaps and claims</strong>: colleagues' requests appear under <span class="ui">More</span> → <span class="ui">Approvals</span>.</li>
<li><strong>May manage the clock</strong>: clock colleagues in and out under <span class="ui">More</span> → <span class="ui">Clock colleagues in/out</span>.</li>
</ul>`,
      },
      {
        heading: "Per function or per person",
        html: `<p>Per function: click the function under <span class="ui">Team</span> → <span class="ui">Departments</span>. Per person: on their profile under <span class="ui">Permissions</span>.</p>`,
      },
      {
        heading: "Making someone an admin",
        html: `<p>Promote them on their profile. They can still be scheduled and switch to their own employee pages through their initials at the bottom of the menu. It cannot be undone yet.</p>`,
      },
    ],
    related: ["departments", "manage-employee", "swaps-claims"],
  },
  {
    id: "locations",
    slug: "locations",
    category: "staff",
    title: "Working with several locations",
    description: "Add locations and plan per site, with departments and employees per location.",
    path: ["Team", "Departments"],
    sections: [
      {
        heading: "Adding a location",
        html: `<p>Go to <span class="ui">Team</span> → <span class="ui">Departments</span> and add a location in the cards under the departments. Then link departments and employees to it.</p>`,
      },
      {
        heading: "Working per location",
        html: `<p>You can filter the schedule and reports on one location. The engine only puts people on shifts at their own locations. Someone clocking in without a shift is asked for the location.</p>`,
      },
    ],
    related: ["departments", "build-schedule"],
  },
  {
    id: "documents",
    slug: "documents",
    category: "staff",
    title: "Keeping employee contracts and documents",
    description: "Upload contracts and certificates per employee. An employee can only download their own.",
    path: ["Team", "Employees"],
    sections: [
      {
        heading: "Uploading a document",
        html: `<p>Open the employee's profile and choose the type and file under documents: PDF, JPG or PNG, at most 8 MB.</p>`,
      },
      {
        heading: "Who sees what?",
        html: `<p>Employees only see their own, under <span class="ui">More</span> → <span class="ui">My documents</span>. Schedulers don't see them. Documents are kept for 7 years after deactivation and then deleted.</p>`,
      },
    ],
    related: ["manage-employee"],
  },

  // ─── Schedule ─────────────────────────────────────────────────────────────
  {
    id: "shift-types",
    slug: "shift-types",
    category: "schedule",
    title: "Setting up shifts",
    description: "Add shifts to your week pattern, with times, days, minimum function and different times per day.",
    path: ["Schedule", "Week pattern"],
    sections: [
      {
        heading: "Adding a shift",
        html: `<ol>
<li>Go to <span class="ui">Schedule</span> → <span class="ui">Week pattern</span>.</li>
<li>Press <span class="ui">Add shift</span> next to a department, or click an existing shift to change it.</li>
<li>Fill in name, start and end, and the days under <span class="ui">Runs on</span>.</li>
<li>Optionally set <span class="ui">Min. function</span>, <span class="ui">Different times on other days</span>, <span class="ui">Fill first when generating</span> and <span class="ui">Closing shift</span>.</li>
</ol>
<p>Each shift is one spot for one person. Need three people? Make three shifts.</p>`,
      },
      {
        heading: "Straight away or from a week",
        html: `<p>At the top of a shift choose <span class="ui">Straight away</span> or <span class="ui">From a week</span>, so that a new time or removing a shift takes effect later. Published weeks stay as they are.</p>`,
      },
      {
        heading: "Only this week",
        html: `<p>Someone working shorter just once? Click the shift on <span class="ui">Schedule</span> → <span class="ui">Week</span> and press <span class="ui">Edit</span>.</p>`,
      },
    ],
    related: ["templates", "departments", "build-schedule"],
  },
  {
    id: "templates",
    slug: "fixed-shifts",
    category: "schedule",
    title: "Setting up your week pattern (fixed shifts)",
    description: "Set once what a normal week looks like, with fixed people, and use a week A and B or a summer pattern.",
    path: ["Schedule", "Week pattern"],
    sections: [
      {
        heading: "How the week pattern works",
        html: `<p><span class="ui">Week pattern</span> is what every new week starts with: shifts on the left, weekdays on top without dates. A change here goes to every upcoming week that isn't published yet.</p>`,
      },
      {
        heading: "Fixing someone",
        html: `<p>Click a cell and pick the person under <span class="ui">Whose fixed shift is it?</span>, with an end date if you like. They are on that shift every new week, with a small lock. <span class="ui">Pick each week</span> frees the spot again.</p>`,
      },
      {
        heading: "Several patterns",
        html: `<p><span class="ui">Another week pattern</span> makes, for instance, a Week B or a Summer pattern. Under <span class="ui">Order</span> you set how they alternate and from which week, and give a period its own pattern. To use another pattern for one week, press the wrench next to the dates on <span class="ui">Schedule</span> → <span class="ui">Week</span>.</p>`,
      },
      {
        heading: "Closing a day or week",
        html: `<p>Switch off a shift that never runs on some weekday here. Closed for, say, Christmas? Choose <span class="ui">Close days…</span> under <span class="ui">Actions</span> on <span class="ui">Schedule</span> → <span class="ui">Week</span>.</p>`,
      },
    ],
    related: ["shift-types", "build-schedule", "engine"],
  },
  {
    id: "build-schedule",
    slug: "build-schedule",
    category: "schedule",
    title: "Building a weekly schedule",
    description: "Put people on shifts, change times, add a note or extra shift and start a week over.",
    path: ["Schedule", "Week"],
    sections: [
      {
        heading: "The week",
        html: `<p>Go to <span class="ui">Schedule</span> → <span class="ui">Week</span>. Shifts per department on the left, days on top, people in the cells. A dashed amber field is still open. Choose the view with <span class="ui">By shift</span> or <span class="ui">By time</span>.</p>`,
      },
      {
        heading: "Putting people on",
        html: `<p>Click a shift. A panel opens: who fits is on top, the others show why not. Pick a name, or <span class="ui">Schedule anyway</span>. You can also select people in the team tab first (fitting open shifts turn green) or drag someone onto a shift.</p>`,
      },
      {
        heading: "Time, note and extra shift",
        html: `<ul>
<li><span class="ui">Edit</span> in the panel changes time or function, for this date only.</li>
<li><span class="ui">Note</span> adds a short text the employee sees.</li>
<li><span class="ui">Extra shift</span> next to a department makes a one-off shift.</li>
</ul>`,
      },
      {
        heading: "Starting over",
        html: `<p>On an unpublished week, <span class="ui">Actions</span> → clear week puts it back to the week pattern.</p>`,
      },
    ],
    related: ["publish", "engine", "templates"],
  },
  {
    id: "publish",
    slug: "publish-schedule",
    category: "schedule",
    title: "Publishing and sharing the schedule",
    description: "Make a week visible to your team, publish changes, restore an older version and export.",
    path: ["Schedule", "Week"],
    sections: [
      {
        heading: "Publishing",
        html: `<p>Press <span class="ui">Publish</span> in the green bar above the schedule. Your team then sees the week and everyone is notified.</p>`,
      },
      {
        heading: "Changing it afterwards",
        html: `<p>Changes to a published week are a draft first: your team still sees the old schedule. Changed shifts get a W. <span class="ui">Publish changes</span> makes them visible and notifies only the people affected. <span class="ui">Discard</span> drops them.</p>`,
      },
      {
        heading: "Versions and old weeks",
        html: `<p>Every publish is a version. Through the version number you can restore an older one as a draft. <span class="ui">Schedule</span> → <span class="ui">Published</span> lists published weeks.</p>`,
      },
      {
        heading: "Exporting",
        html: `<p>Export to PDF or Excel under <span class="ui">Actions</span>.</p>`,
      },
    ],
    related: ["build-schedule", "open-shifts", "notifications"],
  },
  {
    id: "engine",
    slug: "scheduling-engine",
    category: "schedule",
    title: "Generating a schedule automatically",
    description: "Fill a week's open shifts in one go, based on availability, function and contract hours.",
    path: ["Schedule", "Week"],
    plan: "pro",
    sections: [
      {
        heading: "Generating",
        html: `<ol>
<li>Optionally place the people who must be there first; they stay, as do fixed shifts.</li>
<li>Choose generate under <span class="ui">Actions</span>.</li>
<li>Check the result and press <span class="ui">Publish</span>.</li>
</ol>`,
      },
      {
        heading: "What the engine takes into account",
        html: `<p>Department and function, availability, approved leave, at most one shift a day and the maximum number of days. Under 18s get no shift ending after 23:00. Within that it fills as many shifts as possible, priority shifts first, then contract hours, a fair split and preferences. The schedule wishes under advanced options steer long runs and single days off.</p>`,
      },
      {
        heading: "A shift stays open",
        html: `<p>Then nobody fitted. <span class="ui">Actions</span> → <span class="ui">Schedule suggestions</span> shows whom to ask, with as few requests as possible. When they agree, press <span class="ui">Said yes, apply</span>.</p>`,
      },
      {
        heading: "Automatically on a set day",
        html: `<p>Under advanced options, automatic schedule, choose the day, how often and how many weeks ahead. It can publish right away too.</p>`,
      },
    ],
    related: ["build-schedule", "open-shifts", "availability-admin"],
  },
  {
    id: "open-shifts",
    slug: "fill-open-shifts",
    category: "schedule",
    title: "Getting open shifts filled",
    description: "Put someone on yourself, let employees ask for open shifts and offer them automatically.",
    sections: [
      {
        heading: "Putting someone on",
        html: `<p>On <span class="ui">Today</span> an open shift is a ticket showing who is free. On <span class="ui">Schedule</span> → <span class="ui">Week</span> the number of open shifts at the top jumps to the next one.</p>`,
      },
      {
        heading: "Letting employees ask",
        html: `<p>Employees see the open shifts of a published week under <span class="ui">Swap</span> → <span class="ui">Open</span>. Whether you approve each request is set for <a href="/en/manual/swaps-and-claims">claims and swaps</a>.</p>`,
      },
      {
        heading: "Offering automatically",
        html: `<p>Switch on automatic offering under advanced options. Open shifts starting within the look-ahead are offered to colleagues who fit. With direct assignment the first to answer gets the shift.</p>`,
      },
    ],
    related: ["engine", "swaps-claims", "sick"],
  },

  // ─── Availability ─────────────────────────────────────────────────────────
  {
    id: "availability-admin",
    slug: "team-availability",
    category: "availability",
    title: "Viewing and setting your team's availability",
    description: "See who can work when, change availability, choose how it is entered, lock it and send reminders.",
    path: ["Schedule", "Availability"],
    sections: [
      {
        heading: "The overview",
        html: `<p><span class="ui">Schedule</span> → <span class="ui">Availability</span> shows per week who can, who prefers to and who is on leave or sick. Click a name to change their availability, even in a locked week; they are notified.</p>`,
      },
      {
        heading: "Input method",
        html: `<ul>
<li><span class="ui">Time window</span>: a start and end time per day.</li>
<li><span class="ui">Per shift</span>: ticking shifts per day. The engine only uses ticked shifts.</li>
<li><span class="ui">Per department</span>: tapping the department per day, once is can, twice is prefer.</li>
</ul>`,
      },
      {
        heading: "Locking",
        html: `<p><span class="ui">Lock availability</span> locks the current week plus a number of weeks, or everything through a date. A published week is always locked for employees. You can still change anything.</p>`,
      },
      {
        heading: "Reminder",
        html: `<p>The availability reminder asks employees to fill in the coming weeks on a set day and time.</p>`,
      },
    ],
    related: ["give-availability", "engine", "settings"],
  },

  // ─── Requests ─────────────────────────────────────────────────────────────
  {
    id: "swaps-claims",
    slug: "swaps-and-claims",
    category: "requests",
    title: "Approving claims and swap requests",
    description: "How swapping, giving away and asking work, where you approve them and how to automate it.",
    path: ["Requests"],
    sections: [
      {
        heading: "Everything in one place",
        html: `<p>All requests arrive under <span class="ui">Requests</span>. Filter with <span class="ui">All</span>, <span class="ui">Claims</span>, <span class="ui">Swaps</span>, <span class="ui">Leave</span>, <span class="ui">Hours</span> or <span class="ui">Sick</span>.</p>`,
      },
      {
        heading: "Approving or declining",
        html: `<p>On a computer the panel on the right shows who wants what, their hours before and after and the day in that department. Amber means look twice, for example over contract hours. Press <span class="ui">Approve</span> or <span class="ui">Decline</span>, with a <span class="ui">Note for the employee</span> if you like. The schedule updates itself.</p>
<p>If several people ask for the same shift you pick one and the others lapse.</p>`,
      },
      {
        heading: "Approving less yourself",
        html: `<p>Under requests and approval choose <span class="ui">I decide</span>, <span class="ui">Same function automatic</span> or <span class="ui">Always approved</span>. Or give a team lead the permission to approve.</p>`,
      },
    ],
    related: ["open-shifts", "permissions", "swap-shift"],
  },
  {
    id: "leave",
    slug: "vacation-requests",
    category: "requests",
    title: "Deciding on vacation requests",
    description: "Approve or decline vacation and see which shifts open up.",
    path: ["Requests"],
    sections: [
      {
        heading: "Deciding",
        html: `<p>Go to <span class="ui">Requests</span> and choose <span class="ui">Leave</span>. A request shows the period, the balance if you keep one, and which shifts would open up. Press <span class="ui">Approve</span> or <span class="ui">Decline</span>.</p>`,
      },
      {
        heading: "After approval",
        html: `<p>The employee comes off their shifts in that period and counts as unavailable, for the engine too. The balance comes from <span class="ui">Vacation days per year</span> on their profile.</p>`,
      },
    ],
    related: ["request-leave", "open-shifts", "settings"],
  },
  {
    id: "sick",
    slug: "sick-calls",
    category: "requests",
    title: "Handling sick calls",
    description: "What happens when an employee reports sick, and how to fill the shift again.",
    path: ["Requests"],
    sections: [
      {
        heading: "How a sick call works",
        html: `<p>An employee reports sick for one shift or for a period. All shifts in that period open at once and you get one notification.</p>
<p>With <span class="ui">Auto-confirm sick reports</span> (on by default) that is it. With it off, press <span class="ui">Confirm</span> or <span class="ui">Decline</span> under <span class="ui">Requests</span> → <span class="ui">Sick</span>.</p>`,
      },
      {
        heading: "Filling the shift",
        html: `<p>Put someone on from <span class="ui">Today</span>, let colleagues ask for it or use automatic offering. See <a href="/en/manual/fill-open-shifts">Getting open shifts filled</a>.</p>`,
      },
    ],
    related: ["open-shifts", "report-sick", "swaps-claims"],
  },

  // ─── Hours & clocking ─────────────────────────────────────────────────────
  {
    id: "kiosk",
    slug: "clock-kiosk",
    category: "hours",
    title: "Setting up the clock kiosk",
    description: "A tablet at the entrance where employees clock in and out by tapping their name.",
    path: ["Settings", "Settings", "Clock kiosk"],
    sections: [
      {
        heading: "Linking the kiosk",
        html: `<ol>
<li>Switch <span class="ui">Hours tracking</span> on.</li>
<li>In the settings go to <span class="ui">Clock kiosk</span> and press <span class="ui">Generate token</span>.</li>
<li>Copy the code, open <span class="ui">clock.gedekt.com</span> on the tablet, paste it and press <span class="ui">Activate kiosk</span>.</li>
</ol>`,
      },
      {
        heading: "How employees clock",
        html: `<p>They tap their name and choose clock in or clock out, without a PIN. The questions of your <a href="/en/manual/clock-out-form">clock-out form</a> appear at clock-out.</p>`,
      },
      {
        heading: "Tablet lost or replaced?",
        html: `<p>Generate a new code. The old tablet then stops working.</p>`,
      },
    ],
    related: ["phone-clock", "clock-out-form", "hours"],
  },
  {
    id: "phone-clock",
    slug: "phone-clocking",
    category: "hours",
    title: "Letting employees clock with their phone",
    description: "Turn on clocking in the app for businesses without a tablet at the entrance.",
    path: ["Settings", "Settings"],
    sections: [
      {
        heading: "Turning it on",
        html: `<p>Under what you use, switch <span class="ui">Hours tracking</span> on and then clocking with the phone. Employees get <span class="ui">Clock</span> in the bottom menu; <span class="ui">Checklist</span> moves to <span class="ui">More</span>. The kiosk keeps working.</p>`,
      },
      {
        heading: "Good to know",
        html: `<p>There is no location check yet. Clocking in without a planned shift adds an extra shift that day. Forgot to clock out? Twelve hours after the shift ended, Gedekt closes it at the planned end time.</p>`,
      },
    ],
    related: ["kiosk", "hours", "clock-in-out"],
  },
  {
    id: "hours",
    slug: "check-hours",
    category: "hours",
    title: "Checking and correcting worked hours",
    description: "See planned next to clocked per day, add or change hours and approve corrections.",
    path: ["Hours", "Hours"],
    sections: [
      {
        heading: "The day",
        html: `<p>On <span class="ui">Hours</span> → <span class="ui">Hours</span> every shift is a lane on a time axis: hatched is planned, green is clocked. Late, not clocked in and forgotten clock-outs are amber. Click a shift to change the times, or add hours.</p>`,
      },
      {
        heading: "Clocking someone in or out now",
        html: `<p>Go to <span class="ui">Hours</span> → <span class="ui">Clock</span> and tap a name.</p>`,
      },
      {
        heading: "Corrections",
        html: `<p>Employees' corrections are under <span class="ui">Requests</span> → <span class="ui">Hours</span> and on the hours page, old and new side by side. Approve or decline them there.</p>`,
      },
      {
        heading: "Without clocking, and the lock",
        html: `<p>With hours <span class="ui">From the schedule</span>, nobody clocks and planned hours count once the shift has ended. If someone didn't come, delete the hours. After <span class="ui">Lock hours after</span> (5 weeks by default) nobody can change them.</p>`,
      },
    ],
    related: ["reports", "kiosk", "hours-corrections"],
  },
  {
    id: "clock-out-form",
    slug: "clock-out-form",
    category: "hours",
    title: "Setting up the clock-out form (break, meal)",
    description: "Your own questions at clock-out, such as break time or a staff meal with an amount.",
    path: ["Settings", "Settings", "Clock-out form"],
    sections: [
      {
        heading: "Adding a question",
        html: `<p>In the settings go to <span class="ui">Questions when clocking out</span>. Type a question, choose <span class="ui">Yes/No (checkbox)</span>, <span class="ui">Break time (minutes)</span> or a value in euros and press <span class="ui">Add</span>. With <span class="ui">Required</span>, nobody can clock out without answering.</p>`,
      },
      {
        heading: "Where the answers go",
        html: `<p>Into hours, reports and the payroll export. Breaks are taken off worked time when deducting breaks is on.</p>`,
      },
    ],
    related: ["kiosk", "reports", "hours"],
  },
  {
    id: "reports",
    slug: "reports-and-payroll-export",
    category: "hours",
    title: "Reports and the payroll export",
    description: "See worked hours, labour cost, no-shows and contract hours per period and export them for payroll.",
    path: ["Hours", "Reports"],
    sections: [
      {
        heading: "Viewing a report",
        html: `<p>Go to <span class="ui">Hours</span> → <span class="ui">Reports</span>. You see a month; click it for your <span class="ui">Own period</span>. It shows what the period costs, the hours per day and per employee worked against planned, with cost and contract hours.</p>`,
      },
      {
        heading: "Exporting",
        html: `<p>PDF for printing, Excel for a spreadsheet, <span class="ui">Payroll export</span> for your payroll. It is a generic Dutch format with Dutch column names; you map the columns in your payroll software.</p>
<p class="tip">Labour cost is only right when every employee has an hourly rate.</p>`,
      },
    ],
    related: ["hours", "clock-out-form"],
  },

  // ─── Communication ────────────────────────────────────────────────────────
  {
    id: "announcements",
    slug: "announcements",
    category: "communication",
    title: "Sending an announcement to your team",
    description: "Post a message to everyone or to certain departments, functions or locations, with a date if you like.",
    path: ["Team", "Announcements"],
    sections: [
      {
        heading: "Posting one",
        html: `<ol>
<li>Go to <span class="ui">Team</span> → <span class="ui">Announcements</span>.</li>
<li>Fill in title and message and choose the recipients: <span class="ui">Everyone</span> or a selection.</li>
<li>For a meeting add a date; it shows in the recipients' calendar.</li>
<li>Press <span class="ui">Post</span>.</li>
</ol>
<p>It stays at the top until you remove it.</p>`,
      },
    ],
    related: ["chat-logbook", "notifications"],
  },
  {
    id: "chat-logbook",
    slug: "chat-and-logbook",
    category: "communication",
    title: "Team chat",
    description: "Chat with the team in channels, in the same app as the schedule.",
    path: ["Team", "Chat"],
    sections: [
      {
        heading: "Turning chat on",
        html: `<p>Switch on team chat under advanced options. New businesses start with it off.</p>`,
      },
      {
        heading: "Channels",
        html: `<p>Under <span class="ui">Team</span> → <span class="ui">Chat</span> you create channels and choose who sees each one: whole departments or single people. Admins see every channel. Employees find the chat under <span class="ui">More</span> → <span class="ui">Chat</span>.</p>`,
      },
    ],
    related: ["announcements", "notes"],
  },
  {
    id: "notes",
    slug: "notes",
    category: "communication",
    title: "Making notes that stay on your screen",
    description: "Loose notes for everyone who schedules, staying on every page where you put them.",
    sections: [
      {
        heading: "Making a note",
        html: `<p>Choose <span class="ui">Notes</span> in the menu, the notebook button above the schedule or the plus on the card on <span class="ui">Today</span>. A note saves itself.</p>`,
      },
      {
        heading: "Moving and removing",
        html: `<p>Drag a note by its head to where you want it. The cross takes it off your screen; it stays under <span class="ui">Notes</span>. The bin deletes it for everyone.</p>
<p>Everyone who may schedule sees notes. Employees don't.</p>`,
      },
    ],
    related: ["today", "chat-logbook"],
  },
  {
    id: "checklists",
    slug: "checklists",
    category: "communication",
    title: "Checklists for opening and closing",
    description: "Make recurring checklists, assign one-off task lists and see what was ticked off.",
    path: ["Team", "Checklists"],
    sections: [
      {
        heading: "Making a checklist",
        html: `<p>Go to <span class="ui">Team</span> → <span class="ui">Checklists</span>, manage checklists, and add a new one. Name it, choose when it applies and add tasks. Folders sort lists per department; everyone sees them all.</p>`,
      },
      {
        heading: "One-off tasks",
        html: `<p>A new task list is for one time, for one person if you like, with a deadline.</p>`,
      },
      {
        heading: "Seeing what was done",
        html: `<p>Every list is a card for the chosen day; the green one is due now. Below you look two weeks back; a skipped day is amber.</p>`,
      },
    ],
    related: ["employee-checklists", "announcements"],
  },

  // ─── Settings & subscription ──────────────────────────────────────────────
  {
    id: "notifications",
    slug: "notifications",
    category: "account",
    title: "Setting up notifications and reminders",
    description: "Choose what you get per type of message, and which reminders your team gets.",
    path: ["Settings", "Settings"],
    sections: [
      {
        heading: "Your notifications",
        html: `<p>Under notifications switch on push on each device. Per type of message choose off, in the app, or app and pop-up. On an iPhone, add the app to your home screen first.</p>`,
      },
      {
        heading: "For your team",
        html: `<ul>
<li><span class="ui">Shift reminder</span>: a number of hours before the shift, 2 by default.</li>
<li><span class="ui">E-mail when a schedule is published</span>: off by default; an app notification always comes.</li>
<li><span class="ui">Availability reminder</span>: on a set day and time.</li>
</ul>`,
      },
    ],
    related: ["settings", "install-app"],
  },
  {
    id: "billing",
    slug: "billing",
    category: "account",
    title: "Your subscription: paying, switching and cancelling",
    description: "Choose a plan after the free month, pay, switch plans and cancel.",
    path: ["Settings", "Billing"],
    sections: [
      {
        heading: "Price",
        html: `<p>Per active employee per month, incl. VAT: Gedekt €2, Automatic €2.50, AI assistant €3. The employees active on the 1st of the month are counted.</p>`,
      },
      {
        heading: "Paying",
        html: `<p>The first month is free. Go to <span class="ui">Settings</span> → <span class="ui">Billing</span>, choose a plan and pay (for example with iDEAL). You first pay the days up to the next 1st; after that it is automatic every 1st.</p>`,
      },
      {
        heading: "Switching plans",
        html: `<p>Click another plan and confirm the change. It applies at once; the difference is settled on the next 1st.</p>`,
      },
      {
        heading: "Cancelling and unpaid",
        html: `<p>After cancelling everything works until the paid date. After that, or if a payment fails for more than 7 days, you can still look but not change anything.</p>`,
      },
    ],
    related: ["support"],
  },
  {
    id: "support",
    slug: "help-and-support",
    category: "account",
    title: "Asking for help, reporting a bug or requesting a feature",
    description: "Where to go when you can't find something, something doesn't work or you miss a feature.",
    path: ["Settings", "Help"],
    sections: [
      {
        heading: "Search first",
        html: `<p>Under <span class="ui">Settings</span> → <span class="ui">Help</span> you can search this manual and restart the getting started steps.</p>`,
      },
      {
        heading: "A question, problem or own feature",
        html: `<p>Next to the search you can ask a question, report a problem or choose <span class="ui">Own feature</span>: describe a feature, page or look you miss and we build it for your business. Questions are answered by e-mail.</p>`,
      },
    ],
    related: ["setup", "billing"],
  },

  // ─── For employees ────────────────────────────────────────────────────────
  {
    id: "install-app",
    slug: "install-app",
    category: "employee",
    title: "Installing the app and turning on notifications",
    description: "Activate your account, add Gedekt to your home screen and choose your notifications.",
    sections: [
      {
        heading: "Activating your account",
        html: `<p>You get an e-mail with a link and a temporary password. Activate your account and choose your own password at first login. Already have a Gedekt login? Log in with it and accept the invitation.</p>`,
      },
      {
        heading: "Adding it to your home screen",
        html: `<ul>
<li><strong>iPhone</strong>: open app.gedekt.com in Safari, tap share and choose <em>Add to Home Screen</em>.</li>
<li><strong>Android</strong>: open app.gedekt.com in Chrome, open the menu and choose <em>Install app</em> or <em>Add to Home screen</em>.</li>
</ul>`,
      },
      {
        heading: "Notifications, language and display",
        html: `<p>Under <span class="ui">More</span> → <span class="ui">Settings</span> turn on push notifications and choose per type of message what you get. Language and dark mode are there too.</p>`,
      },
    ],
    related: ["give-availability", "view-schedule"],
  },
  {
    id: "give-availability",
    slug: "give-availability",
    category: "employee",
    title: "Giving your availability",
    description: "Set your fixed week, fill in one week differently and say how many days you want to work.",
    path: ["Available"],
    sections: [
      {
        heading: "Your fixed week",
        html: `<p>Tap <span class="ui">Available</span> at the bottom. <span class="ui">Fixed week</span> applies every week. Per day, depending on your business, fill in a time, tick shifts or tap the department (once is can, twice is prefer). Also set the most days you want to work.</p>`,
      },
      {
        heading: "One week differently",
        html: `<p>Press <span class="ui">Tap for by week</span>, choose the week and change only that one. Your fixed week stays.</p>`,
      },
      {
        heading: "Don't forget to save",
        html: `<p>A banner at the bottom says it is not saved yet: tap <span class="ui">Save</span>.</p>`,
      },
      {
        heading: "Locked week",
        html: `<p>A published or locked week can only be viewed. Can't make it after all? Swap your shift or talk to your manager.</p>`,
      },
    ],
    related: ["view-schedule", "request-leave"],
  },
  {
    id: "view-schedule",
    slug: "view-schedule",
    category: "employee",
    title: "Viewing your schedule and adding it to your calendar",
    description: "Your next shift, your week or month, who else is working, and your shifts in your own calendar.",
    path: ["Schedule"],
    sections: [
      {
        heading: "Your schedule",
        html: `<p><span class="ui">Schedule</span> opens with your next shift and who you work with. Below are this week and your upcoming shifts. Tap the title to switch between week and month. You only see published weeks. Tap a shift for details and the note.</p>`,
      },
      {
        heading: "In your own calendar",
        html: `<p>Under <span class="ui">More</span> → <span class="ui">Settings</span>, calendar, choose Google, Apple or copy the link. Your shifts stay up to date.</p>`,
      },
    ],
    related: ["swap-shift", "give-availability"],
  },
  {
    id: "swap-shift",
    slug: "swap-shift",
    category: "employee",
    title: "Swapping or giving away a shift",
    description: "Swap or give away a shift you can't work, to a colleague or to everyone.",
    path: ["Swap"],
    sections: [
      {
        heading: "How to do it",
        html: `<ol>
<li>Tap your shift on <span class="ui">Schedule</span>, or choose <span class="ui">Swap or give away a shift</span> under <span class="ui">Swap</span>.</li>
<li>Choose <span class="ui">Swap</span> or <span class="ui">Give away</span>.</li>
<li>Choose a colleague or <span class="ui">Open to everyone</span>. When swapping with a colleague, also pick the shift you want back.</li>
<li>Add a note if you like and press <span class="ui">Confirm</span>.</li>
</ol>`,
      },
      {
        heading: "After that",
        html: `<p>Until it is settled the shift stays yours. Under <span class="ui">Swap</span> → <span class="ui">My requests</span> you see where it stands and can <span class="ui">Withdraw</span>.</p>`,
      },
    ],
    related: ["claim-shift", "report-sick"],
  },
  {
    id: "claim-shift",
    slug: "claim-open-shift",
    category: "employee",
    title: "Picking up an open shift",
    description: "Work extra by asking for an open shift or taking over a colleague's.",
    path: ["Swap"],
    sections: [
      {
        heading: "Open shifts",
        html: `<p>Under <span class="ui">Swap</span> tap <span class="ui">Open</span>, tap a shift and ask for it. Read any warning first.</p>`,
      },
      {
        heading: "Colleagues' shifts",
        html: `<p><span class="ui">Offered</span> shows what colleagues give away or want to swap. Take one over. Sometimes it is yours at once, sometimes your manager approves first.</p>`,
      },
    ],
    related: ["swap-shift", "view-schedule"],
  },
  {
    id: "report-sick",
    slug: "report-sick",
    category: "employee",
    title: "Reporting sick",
    description: "Report sick for one shift or a period, so your manager knows at once.",
    path: ["More", "Leave & sick"],
    sections: [
      {
        heading: "For one shift",
        html: `<p>Tap the shift on <span class="ui">Schedule</span> and choose <span class="ui">Report sick</span>.</p>`,
      },
      {
        heading: "For several days",
        html: `<p>Go to <span class="ui">More</span> → <span class="ui">Leave & sick</span> (or <span class="ui">Report sick</span>), choose <span class="ui">Report sick</span> and fill in the first and last day. All your shifts in that period open up.</p>
<p class="tip">Agreed to phone as well? Do that too.</p>`,
      },
    ],
    related: ["swap-shift", "request-leave"],
  },
  {
    id: "request-leave",
    slug: "request-vacation",
    category: "employee",
    title: "Requesting vacation",
    description: "Ask for time off in the app, follow its status and see your remaining days.",
    path: ["More", "Leave & sick"],
    sections: [
      {
        heading: "Making a request",
        html: `<ol>
<li>Go to <span class="ui">More</span> → <span class="ui">Leave & sick</span>.</li>
<li>Under <span class="ui">New request</span> choose <span class="ui">From</span> and <span class="ui">Up to and including</span>, with a message if you like.</li>
<li>Press <span class="ui">Request</span>.</li>
</ol>
<p><span class="ui">My requests</span> shows where it stands. While it is pending you can <span class="ui">Withdraw</span>.</p>`,
      },
    ],
    related: ["give-availability", "report-sick"],
  },
  {
    id: "clock-in-out",
    slug: "clock-in-out",
    category: "employee",
    title: "Clocking in and out",
    description: "Clock at the kiosk or on your phone, and what to do if you forgot.",
    sections: [
      {
        heading: "At the kiosk",
        html: `<p>Tap your name and choose clock in, and at the end clock out. Answer any questions that appear.</p>`,
      },
      {
        heading: "On your phone",
        html: `<p>If switched on, tap <span class="ui">Clock</span> at the bottom and then clock in or out. Your business decides how times are rounded; the screen tells you.</p>`,
      },
      {
        heading: "Forgot to clock?",
        html: `<p>Ask for a correction. See <a href="/en/manual/hours-and-corrections">Viewing your hours and asking for a correction</a>.</p>`,
      },
    ],
    related: ["hours-corrections", "view-schedule"],
  },
  {
    id: "hours-corrections",
    slug: "hours-and-corrections",
    category: "employee",
    title: "Viewing your hours and asking for a correction",
    description: "See your worked hours per week or month and ask for a correction when something is off.",
    sections: [
      {
        heading: "Your hours",
        html: `<p>They are under <span class="ui">Clock</span> at the bottom, or under <span class="ui">Hours</span> if your business doesn't clock with the phone. Tap the title to switch between week and month.</p>`,
      },
      {
        heading: "Asking for a correction",
        html: `<p>Tap the shift and fill in the right times. Worked without a shift or forgot to clock in? Choose <span class="ui">Worked without a shift or forgot to clock in? Enter your hours here</span>. While it is pending you can <span class="ui">Withdraw</span> it.</p>`,
      },
    ],
    related: ["clock-in-out"],
  },
  {
    id: "employee-checklists",
    slug: "checklist",
    category: "employee",
    title: "Ticking off a checklist",
    description: "Tick off opening or closing tasks and send the checklist.",
    path: ["Checklist"],
    sections: [
      {
        heading: "How it works",
        html: `<p>Tap <span class="ui">Checklist</span> at the bottom, or under <span class="ui">More</span> if your hours are in the app. Start a list, tick off the tasks, add a note if you like and send it. One-off tasks for you are there too.</p>`,
      },
    ],
    related: ["clock-in-out"],
  },
  {
    id: "gedekt-ai",
    slug: "gedekt-ai",
    category: "account",
    title: "Gedekt AI: ask questions about your schedule, hours and staff",
    description: "Ask about your schedule, staff, hours or requests, or ask how to do something. Gedekt AI answers, but never changes anything.",
    path: ["Gedekt AI"],
    plan: "business",
    sections: [
      {
        heading: "What can you ask?",
        html: `<p>Gedekt AI is an assistant for admins, built into the app. It knows your business's data and the Gedekt manual. You can ask it two kinds of questions:</p>
<ul>
<li><strong>About your own data</strong>: schedule, employees, hours, availability and open requests. For example <em>Who is scheduled tomorrow?</em>, <em>Is anyone clocked in right now?</em> or <em>Any pending requests I should look at?</em></li>
<li><strong>How do I...?</strong> For example <em>How do I approve a shift swap?</em>. It looks the answer up in the manual.</li>
</ul>`,
      },
      {
        heading: "Opening Gedekt AI",
        html: `<ol>
<li>Tap the round button at the bottom right of the app (<span class="ui">Open Gedekt AI</span>).</li>
<li>Pick one of the example questions, or type your own at <span class="ui">Ask a question…</span>.</li>
<li>Use the thumbs on an answer to say whether it was right. <span class="ui">Clear chat</span> starts over.</li>
</ol>`,
      },
      {
        heading: "What doesn't it do?",
        html: `<p>Gedekt AI can answer questions, but it can't change anything for you: it won't edit a schedule, an employee or a setting. If you ask, it points you to the page in the app where you do it yourself.</p>
<p>It only answers questions about Gedekt and about your own data. If it doesn't know, it says so instead of guessing. Always double-check important numbers or agreements on the page itself.</p>`,
      },
      {
        heading: "Don't see the button?",
        html: `<p>Gedekt AI is only in the AI assistant plan and is switched on per business. If you don't see the button, it isn't on for your business yet. <a href="/en/contact">Get in touch</a> and we'll look into it.</p>`,
      },
    ],
    related: ["swaps-claims", "view-schedule"],
  },
];

export const enManual: ManualArticle[] = articles.map((a) => ({ ...a, lang: "en" }));
