<script lang="ts">
	import MobileMenu from "./MobileMenu.svelte";
	import "./styles/side.css";
	import "./styles/bottom.css";
	import "./styles/categories.css";
	import { page } from "$app/state";
	import { afterNavigate } from "$app/navigation";
	import { onMount, tick } from "svelte";
	import { MediaQuery } from "svelte/reactivity";
	import { motion } from "@humanspeak/svelte-motion";
	import Wallet from "@lucide/svelte/icons/wallet";
	import PanelLeftClose from "@lucide/svelte/icons/panel-left-close";
	import PanelRightClose from "@lucide/svelte/icons/panel-right-close";
	import Command from "@lucide/svelte/icons/command";
	import Search from "@lucide/svelte/icons/search";
	import Plus from "@lucide/svelte/icons/plus";
	import Ellipsis from "@lucide/svelte/icons/ellipsis";
	import EllipsisVertical from "@lucide/svelte/icons/ellipsis-vertical";
	import Bell from "@lucide/svelte/icons/bell";
	import LayoutGrid from "@lucide/svelte/icons/layout-grid";
	import Receipt from "@lucide/svelte/icons/receipt";
	import Repeat from "@lucide/svelte/icons/repeat";
	import ChartNoAxesColumnIncreasing from "@lucide/svelte/icons/chart-no-axes-column-increasing";
	import Gauge from "@lucide/svelte/icons/gauge";
	import X from "@lucide/svelte/icons/x";
	import Settings from "@lucide/svelte/icons/settings";
	import UserRound from "@lucide/svelte/icons/user-round";
	import CircleQuestionMark from "@lucide/svelte/icons/circle-question-mark";
	import LogOut from "@lucide/svelte/icons/log-out";
	import {
		Menu,
		MenuTrigger,
		MenuContent,
		MenuItem,
		Popover,
		PopoverTrigger,
		PopoverContent,
	} from "@expensetracker/ui";
	import { categories } from "./categories";
	import CategoryForm from "./CategoryForm.svelte";
	import SearchCommand from "./SearchCommand.svelte";
	const links = [
		{ label: "Inbox", path: "/inbox", icon: Bell },
		{ label: "Overview", path: "/dashboard", icon: LayoutGrid },
		{ label: "Expenses", path: "/expenses", icon: Receipt },
		{ label: "Recurring", path: "/recurring", icon: Repeat },
		{ label: "Reports", path: "/reports", icon: ChartNoAxesColumnIncreasing },
		{ label: "Budgets", path: "/budgets", icon: Gauge },
	];
	const account = [
		{ label: "Profile", icon: UserRound },
		{ label: "Settings", icon: Settings },
		{ label: "Help", icon: CircleQuestionMark },
	];
	const tabletQuery = "(max-width: 1024px)";
	const mobile = new MediaQuery("(max-width:720px)");

	const reduced = new MediaQuery("(prefers-reduced-motion:reduce)");
	let mac = $state(false);
	let profile = $state(false),
		category = $state(false),
		search = $state(false),
		menu = $state(false);

	let morphing = $state(false);
	let activePath = $derived(page.url.pathname);
	onMount(() => {
		mac = /mac/i.test(navigator.platform);
		const tablet = matchMedia(tabletQuery);
		function resetSidebar() {
			const root = document.documentElement;
			if (tablet.matches) {
				root.dataset.sidebar = "collapsed";
				return;
			}
			try {
				root.dataset.sidebar =
					localStorage.getItem("sidebar") === "collapsed" ? "collapsed" : "expanded";
			} catch {
				root.dataset.sidebar = "expanded";
			}
		}
		resetSidebar();
		tablet.addEventListener("change", resetSidebar);
		return () => tablet.removeEventListener("change", resetSidebar);
	});
	$effect(() => {
		if (mobile.current) {
			profile = false;
			category = false;
		} else {
			menu = false;
		}
		search = false;
	});

	afterNavigate(() => {
		menu = false;
		search = false;
	});
	function toggle() {
		const root = document.documentElement;
		const next = root.dataset.sidebar === "collapsed" ? "expanded" : "collapsed";
		root.dataset.sidebar = next;
		if (!matchMedia(tabletQuery).matches) {
			try {
				localStorage.setItem("sidebar", next);
			} catch {
				/* The toggle still works for this page. */
			}
		}
	}
	function showSearch(next: boolean) {
		if (next === search) return;
		if (!document.startViewTransition || reduced.current || mobile.current) {
			search = next;
			return;
		}
		morphing = true;
		tick().then(() => {
			const transition = document.startViewTransition(async () => {
				search = next;
				await tick();
			});
			transition.finished.finally(() => (morphing = false));
		});
	}
	function shortcut(e: KeyboardEvent) {
		if (!mobile.current && (e.metaKey || e.ctrlKey) && e.key === "k") {
			e.preventDefault();
			showSearch(!search);
		}
	}
</script>

<svelte:window onkeydown={shortcut} />
<aside class="side-sidebar">
	<div class="side-head" data-sidebar-head>
		<a href="/dashboard" class="side-brand" data-sidebar-content>
			<span class="side-brandMark"><Wallet size={16} /></span><strong class="side-brandStrong">
				Ledgerly
			</strong>
		</a>
		<div class="side-brandContainer" data-expanded>
			<span class="side-brandMark side-brandMarkFade"><Wallet size={16} /></span><button
				class="button ghost iconSm side-collapseButton side-expandButton"
				aria-label="Expand sidebar"
				data-tip="Expand sidebar"
				onclick={toggle}
			>
				<PanelRightClose size={16} />
			</button>
		</div>
		<button class="side-collapseButton" aria-label="Toggle sidebar" data-collapsed onclick={toggle}>
			<PanelLeftClose size={16} />
		</button>
	</div>
	<div class="side-section">
		<div class="side-primarySection">
			<button
				class="button ghost sm side-search"
				aria-label="Search"
				data-tip="Search"
				data-sidebar-search
				class:morph={morphing && !search}
				onclick={() => showSearch(true)}
			>
				<span class="side-icon"><Search size={16} /></span><span class="side-searchLabel">
					Search....
				</span><span class="shortcut" class:hideShortcut={search} aria-hidden="true">
					<kbd class="side-kbd">
						{#if mac}<Command size={12} />K{:else}Ctrl+K{/if}
					</kbd>
				</span>
			</button>
			<nav class="side-nav" aria-label="Primary navigation">
				{#each links as link}
					{@const active = activePath === link.path}
					<a
						class="side-item"
						class:side-itemActive={active}
						data-sidebar-item
						href={link.path + (link.path === "/expenses" ? "?page=1" : "")}
						aria-current={active ? "page" : undefined}
						data-tip={link.label}
						aria-label={link.label === "Inbox" ? "Inbox, 3 unread" : link.label}
					>
						<span
							class="side-icon"
							class:side-iconWithDot={link.label === "Inbox"}
							data-sidebar-icon
						>
							<link.icon size={16} />{#if link.label === "Inbox"}<span
									class="side-unreadDot"
									data-sidebar-unread-dot
								></span>{/if}
						</span>
						<span data-sidebar-content>{link.label}</span>{#if link.label === "Inbox"}<span
								data-sidebar-content
								class="side-count"
							>
								3
							</span>{:else if link.label === "Expenses"}<span
								class="side-count"
								data-sidebar-content
							>
								24
							</span>{/if}
					</a>
				{/each}
			</nav>
		</div>
		<div class="side-categorySection" data-sidebar-category-section>
			<div class="side-navLabel" data-sidebar-category-label>
				<span data-sidebar-content>Categories</span>
				<Popover bind:open={category}>
					<PopoverTrigger
						class="side-navLabelAdd"
						data-tip="New category"
						aria-label="New category"
					>
						<Plus size={16} />
					</PopoverTrigger>
					<PopoverContent
						class="popover-content category-menu"
						side="bottom"
						sideOffset={6}
						align="start"
						initialFocus="#category-name"
					>
						<div class="sheet-header sheet-headerDivider">
							<h2 class="sheet-title">New category</h2>
							<button
								class="button ghost iconSm sheet-iconButton sheet-iconEnd"
								aria-label="Close"
								onclick={() => (category = false)}
							>
								<X size={14} />
							</button>
						</div>
						<CategoryForm cancel={() => (category = false)} />
					</PopoverContent>
				</Popover>
			</div>
			<div class="side-categories">
				{#each categories as c}
					<span class="side-item" data-tip={c.label} data-sidebar-item>
						<span class="side-dot"><span class="side-dotMarker {c.dot}"></span></span><span
							data-sidebar-content
						>
							{c.label}
						</span><span data-sidebar-content class="side-count">{c.count}</span>
					</span>
				{/each}
			</div>
		</div>
	</div>
	<div class="side-container">
		<Menu bind:open={profile}>
			<MenuTrigger
				class="dropdown-trigger side-user"
				data-sidebar-user
				aria-label="Open profile menu"
			>
				<span class="side-avatar">CM</span><span class="side-userText" data-sidebar-content>
					<strong class="side-userStrong">Chibuike Maduabuchi</strong>
				</span><span class="side-userMore" data-sidebar-content><Ellipsis size={16} /></span>
			</MenuTrigger>
			<MenuContent
				side="top"
				class="dropdown-content side-profileMenu"
				align="center"
				sideOffset={15}
				collisionPadding={5}
			>
				<div class="dropdown-label side-userMenuIdentity">
					<strong class="side-userMenuName">Chibuike Maduabuchi</strong><span
						class="side-userMenuEmail"
					>
						chibuikemaduabuchi2023@gmail.com
					</span>
				</div>
				<div class="dropdown-separator"></div>
				<div class="dropdown-group">
					{#each account as item}<MenuItem class="dropdown-item" value={item.label}>
							<item.icon size={16} />{item.label}
						</MenuItem>{/each}
				</div>
				<div class="dropdown-separator"></div>
				<MenuItem class="dropdown-item dropdown-destructive" value="logout">
					<LogOut size={16} />Sign out
				</MenuItem>
			</MenuContent>
		</Menu>
	</div>
</aside>
<header class="shell-mobileTopbar">
	<a class="shell-mobileBrand" href="/dashboard">
		<span class="shell-brandMark"><Wallet size={16} /></span>Ledgerly
	</a>
	<div class="shell-mobileActions">
		<button
			class="button ghost icon shell-mobileMenu"
			aria-label="Search"
			onclick={() => showSearch(true)}
		>
			<Search size={18} />
		</button>
		<button
			class="button ghost icon shell-mobileMenu"
			aria-label="Open menu"
			onclick={() => {
				menu = true;
			}}
		>
			<EllipsisVertical size={18} />
		</button>
	</div>
</header>
<MobileMenu bind:open={menu} />
<SearchCommand open={search} onChange={showSearch} />
<nav class="bottom-nav" aria-label="Primary">
	{#each links.slice(1) as link (link.path)}
		{@const active = activePath === link.path}
		<a
			class="bottom-item"
			class:bottom-itemActive={active}
			href={link.path + (link.path === "/expenses" ? "?page=1" : "")}
			aria-current={active ? "page" : undefined}
			aria-label={link.label}
		>
			<!-- The label changes sibling widths. The pill needs measured positions across different links. -->
			{#if active}<motion.span
					class="bottom-pill"
					layoutId={reduced.current ? undefined : "bottom-nav-pill"}
					transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
				/>{/if}
			<motion.span
				class="bottom-content"
				layout={reduced.current ? false : "position"}
				transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
			>
				<span class="bottom-icon" class:bottom-iconActive={active}>
					<link.icon size={18} />
				</span><span class="bottom-label" class:bottom-labelActive={active}>{link.label}</span>
			</motion.span>
		</a>
	{/each}
</nav>

<style>
	.shortcut {
		filter: blur(0);
		transition:
			opacity 0.25s ease,
			filter 0.25s ease;
	}
	.hideShortcut {
		opacity: 0;
		filter: blur(4px);
	}
	.side-collapseButton {
		height: 24px;
		width: 24px;
	}
	.side-userText {
		text-align: left;
	}
	@media (min-width: 721px) {
		.morph {
			view-transition-name: search-surface;
		}
		.morph .side-icon {
			view-transition-name: search-icon;
		}
		.morph .side-searchLabel {
			view-transition-name: search-label;
		}
	}
</style>
