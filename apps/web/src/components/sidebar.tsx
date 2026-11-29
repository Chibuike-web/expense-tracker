import {
	Button,
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@expensetracker/ui";
import { Link } from "@tanstack/react-router";
import * as stylex from "@stylexjs/stylex";
import { useEffect, useRef, useState } from "react";
import { Bell, ChartNoAxesColumnIncreasing, CircleHelp, Command, Gauge, LayoutGrid, LogOut, MoreHorizontal, PanelLeftClose, PanelRightClose, Plus, Receipt, Repeat, Search, Settings, UserRound, Wallet } from "lucide-react";
import { categories } from "../categories";
import { useMediaQuery } from "../hooks/use-media-query";
import { color, font, motion as motionTokens, radius, size, space } from "../tokens.stylex";
import { NewCategoryPopover } from "./new-category-popover";
import { SearchPopover } from "./search-command";
import { motion } from "motion/react";

const styles = stylex.create({
	sidebar: {
		backgroundColor: color.sidebar,
		borderRightColor: color.sidebarLine,
		borderRightStyle: "solid",
		borderRightWidth: 1,
		color: color.ink,
		display: { default: "flex", "@media (max-width: 720px)": "none" },
		flex: `0 0 ${size.sidebar}`,
		flexDirection: "column",
		height: "100%",
		overflow: "hidden",
		transition: `flex-basis ${motionTokens.slow}, width ${motionTokens.slow}`,
		width: size.sidebar,
	},
	sidebarCollapsed: {
		flex: `0 0 ${size.sidebarCollapsed}`,
		width: size.sidebarCollapsed,
	},
	head: {
		alignItems: "center",
		display: "flex",
		gap: space.xs,
		height: size.controlXl,
		justifyContent: "space-between",
		paddingInline: space.md,
		paddingBlockStart: space.xs,
		transition: `padding ${motionTokens.slow}`,
	},
	brand: {
		alignItems: "center",
		borderRadius: radius.md,
		display: "flex",
		flex: "1 1 auto",
		gap: space.insetXs,
		minWidth: 0,
	},
	brandContainer: {
		display: "flex",
		alignItems: "center",
		position: "relative",
	},
	brandMark: {
		alignItems: "center",
		backgroundColor: color.sidebarLogo,
		borderRadius: radius.sm,
		color: color.onAccent,
		display: "inline-flex",
		flex: `0 0 ${size.controlXs}`,
		height: size.controlXs,
		justifyContent: "center",
		width: size.controlXs,
	},
	brandMarkFade: {
		filter: { default: "none", [stylex.when.ancestor(":hover")]: "blur(4px)" },
		opacity: { default: 1, [stylex.when.ancestor(":hover")]: 0 },
		transform: { default: "scale(1)", [stylex.when.ancestor(":hover")]: "scale(0.8)" },
		transition: `opacity ${motionTokens.fast}, transform ${motionTokens.fast}, filter ${motionTokens.fast}`,
	},
	brandText: { minWidth: 0 },
	brandStrong: {
		color: color.ink,
		display: "block",
		fontSize: font.sizeBase,
		fontWeight: font.weightSemibold,
		lineHeight: font.lineLg,
		whiteSpace: "nowrap",
	},
	collapseButton: {
		alignItems: "center",
		backgroundColor: { default: "transparent", ":hover": color.sidebarHover },
		borderRadius: radius.full,
		color: { default: color.sidebarMuted, ":hover": color.ink },
		cursor: "pointer",
		display: "inline-flex",
		flexShrink: 0,
		justifyContent: "center",
		padding: 0,
		transition: `background-color ${motionTokens.fast}, color ${motionTokens.fast}`,
	},

	expandButton: {
		filter: { default: "blur(4px)", [stylex.when.ancestor(":hover")]: "none" },
		left: "50%",
		opacity: { default: 0, [stylex.when.ancestor(":hover")]: 1 },
		position: "absolute",
		top: "50%",
		translate: "-50% -50%",
		transform: {
			default: "scale(0.5)",
			[stylex.when.ancestor(":hover")]: "scale(1)",
		},
		transition: `background-color ${motionTokens.fast}, color ${motionTokens.fast}, opacity ${motionTokens.fast}, transform ${motionTokens.fast}, filter ${motionTokens.fast}`,
	},
	section: {
		overflowX: "hidden",
		overflowY: "auto",
	},
	sectionCollapsed: { scrollbarWidth: "none" },
	primarySection: {
		display: "flex",
		flexDirection: "column",
		paddingBlock: space.md,
		paddingInline: space.xs,
		width: "100%",
	},
	search: {
		alignItems: "center",
		backgroundColor: { default: "transparent", ":hover": color.sidebarHover },
		borderRadius: radius.full,
		color: { default: color.sidebarMuted, ":hover": color.ink },
		cursor: "pointer",
		display: "flex",
		fontSize: font.sizeBase,
		fontWeight: font.weightRegular,
		gap: space.xs,
		height: size.controlMd,
		minHeight: size.controlMd,
		justifyContent: "normal",
		lineHeight: font.lineMd,
		paddingInlineEnd: 6,
		paddingInlineStart: space.insetMd,
		transition: `background-color ${motionTokens.fast}, padding ${motionTokens.slow}`,
		width: "100%",
		":active": { transform: null },
	},
	searchLabel: {
		flex: 1,
		fontWeight: font.weightMedium,
		lineHeight: font.lineMd,
		textAlign: "left",
	},
	kbd: {
		alignItems: "center",
		backgroundColor: color.sidebarActive,
		borderRadius: radius.full,
		color: color.sidebarMuted,
		display: "inline-flex",
		flexShrink: 0,
		fontFamily: font.family,
		fontSize: font.sizeSm,
		fontWeight: font.weightMedium,
		gap: space.xxxs,
		height: 20,
		lineHeight: font.lineXs,
		paddingBlock: space.xxxs,
		paddingInlineEnd: 5,
		paddingInlineStart: space.insetXs,
	},
	nav: { display: "flex", flexDirection: "column", gap: space.xxxs, paddingBlockStart: 2 },
	navLabel: {
		alignItems: "center",
		color: color.sidebarMuted,
		display: "flex",
		fontSize: font.sizeSm,
		fontWeight: font.weightMedium,
		height: size.controlXs,
		justifyContent: "space-between",
		lineHeight: font.lineSm,
		paddingInlineEnd: space.xs,
		paddingInlineStart: space.insetMd,
		transition: `padding ${motionTokens.slow}`,
		whiteSpace: "nowrap",
	},
	navLabelAdd: {
		alignItems: "center",
		backgroundColor: { default: "transparent", ":hover": color.iconChip },
		borderRadius: radius.full,
		borderWidth: 0,
		color: { default: color.sidebarMuted, ":hover": color.ink },
		cursor: "pointer",
		display: "inline-flex",
		height: size.controlXs,
		justifyContent: "center",
		padding: 0,
		width: size.controlXs,
	},
	item: {
		alignItems: "center",
		backgroundColor: { default: "transparent", ":hover": color.sidebarHover },
		borderRadius: radius.full,
		color: { default: color.inkSoft, ":hover": color.ink },
		display: "flex",
		flexShrink: 0,
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		gap: space.xs,
		height: size.controlMd,
		lineHeight: font.lineMd,
		paddingInline: space.insetMd,
		transition: `background-color ${motionTokens.fast}, color ${motionTokens.fast}, padding ${motionTokens.slow}`,
		whiteSpace: "nowrap",
	},
	itemActive: { backgroundColor: color.sidebarActive, color: color.ink },
	icon: {
		alignItems: "center",
		display: "inline-flex",
		flex: `0 0 ${size.iconSm}`,
		height: size.iconSm,
		justifyContent: "center",
		lineHeight: 0,
		width: size.iconSm,
	},
	iconWithDot: { position: "relative" },
	unreadDot: {
		backgroundColor: color.accent,
		borderRadius: radius.full,
		boxShadow: `0 0 0 2px ${color.sidebar}`,
		height: 6,
		insetInlineEnd: -1,
		position: "absolute",
		top: -1,
		width: 6,
	},
	count: {
		color: color.sidebarMuted,
		fontSize: font.sizeSm,
		fontVariantNumeric: "tabular-nums",
		lineHeight: font.lineSm,
		marginLeft: "auto",
	},
	categorySection: {
		display: "flex",
		flexDirection: "column",
		gap: space.xs,
		paddingBlock: space.md,
		width: "100%",
		paddingInline: space.xs,
	},
	categories: { display: "flex", flexDirection: "column", gap: 2 },
	dot: {
		alignItems: "center",
		display: "inline-flex",
		flex: `0 0 ${size.iconSm}`,
		height: size.iconSm,
		justifyContent: "center",
		width: size.iconSm,
	},
	dotMarker: { borderRadius: radius.full, flex: "0 0 6px", height: 6, width: 6 },
	user: {
		alignItems: "center",
		display: "flex",
		gap: space.xs,
		paddingBlock: space.xxs,
		paddingInlineEnd: space.insetMd,
		paddingInlineStart: space.xs,
		color: { default: color.inkSoft, ":hover": color.ink },
		transition: `background-color ${motionTokens.fast}, color ${motionTokens.fast}, padding ${motionTokens.slow}, width ${motionTokens.slow}`,
		width: "100%",
	},

	avatar: {
		alignItems: "center",
		backgroundColor: color.accentSoft,
		borderRadius: radius.full,
		color: color.sidebarLogo,
		display: "inline-flex",
		flex: `0 0 ${size.controlXs}`,
		fontSize: font.sizeXs,
		fontWeight: font.weightSemibold,
		height: size.controlXs,
		justifyContent: "center",
		lineHeight: font.lineXs,
		width: size.controlXs,
	},
	userText: {
		display: "flex",
		flex: "1 1 auto",
		flexDirection: "column",
		gap: space.xxxs,
		minWidth: 0,
	},
	userStrong: {
		color: "inherit",
		display: "block",
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		lineHeight: font.lineMd,
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
	},
	userMore: {
		alignItems: "center",
		color: color.sidebarMuted,
		display: "inline-flex",
		flex: `0 0 ${size.iconSm}`,
		height: size.iconSm,
		justifyContent: "center",
		lineHeight: 0,
		width: size.iconSm,
	},
	userMenuIdentity: { display: "flex", flexDirection: "column", gap: space.xxxs, minWidth: 0 },
	userMenuName: {
		color: color.ink,
		fontSize: font.sizeBase,
		fontWeight: font.weightMedium,
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
	},
	userMenuEmail: {
		color: color.inkSoft,
		fontSize: font.sizeSm,
		overflow: "hidden",
		textOverflow: "ellipsis",
		whiteSpace: "nowrap",
	},
	profileMenu: { width: size.profileMenuWidth },
	container: {
		height: 48,
		flexShrink: 0,
		display: "flex",
		alignItems: "center",
		borderTopColor: color.sidebarLine,
		borderTopStyle: "solid",
		borderTopWidth: 1,
		paddingInline: space.xs,
		marginBlockEnd: space.xs,
		marginBlockStart: "auto",
	},
});

const unreadCount = 3;

export function Sidebar() {
	const isMacOS = /mac/i.test(navigator.platform);
	const [profileMenuOpen, setProfileMenuOpen] = useState(false);
	const [newCategoryOpen, setNewCategoryOpen] = useState(false);
	const [searchOpen, setSearchOpen] = useState(false);
	const [desktopCollapsed, setDesktopCollapsed] = useState(
		() => localStorage.getItem("sidebar") === "collapsed",
	);
	const [tabletCollapsed, setTabletCollapsed] = useState(true);
	const footerRef = useRef<HTMLDivElement>(null);
	const isMobile = useMediaQuery("(max-width: 720px)");
	const isTablet = useMediaQuery("(max-width: 1024px)");
	const [wasTablet, setWasTablet] = useState(isTablet);
	const collapsed = isTablet ? tabletCollapsed : desktopCollapsed;

	if (isTablet !== wasTablet) {
		setWasTablet(isTablet);
		setTabletCollapsed(true);
	}

	// Popups are portaled outside the sidebar, so CSS hiding the sidebar does not close them.
	if (isMobile && (profileMenuOpen || newCategoryOpen || searchOpen)) {
		setProfileMenuOpen(false);
		setNewCategoryOpen(false);
		setSearchOpen(false);
	}

	useEffect(() => {
		if (isMobile) return;
		const toggleSearch = (event: KeyboardEvent) => {
			if (event.key !== "k" || !(event.metaKey || event.ctrlKey)) return;
			event.preventDefault();
			setSearchOpen((open) => !open);
		};

		window.addEventListener("keydown", toggleSearch);
		return () => window.removeEventListener("keydown", toggleSearch);
	}, [isMobile]);

	useEffect(() => {
		document.documentElement.dataset.sidebar = collapsed ? "collapsed" : "expanded";
	}, [collapsed]);

	function toggleSidebar() {
		if (isTablet) {
			setTabletCollapsed(!collapsed);
			return;
		}
		setDesktopCollapsed(!collapsed);
		localStorage.setItem("sidebar", collapsed ? "expanded" : "collapsed");
	}

	return (
		<aside {...stylex.props(styles.sidebar, collapsed && styles.sidebarCollapsed)}>
			<TooltipProvider>
				<div {...stylex.props(styles.head)} data-sidebar-head>
					<Link {...stylex.props(styles.brand)} to="/dashboard" data-sidebar-content>
						<span {...stylex.props(styles.brandMark)}>
							<Wallet size={16} />
						</span>
						<span {...stylex.props(styles.brandText)}>
							<strong {...stylex.props(styles.brandStrong)}>Ledgerly</strong>
						</span>
					</Link>

					<div {...stylex.props(stylex.defaultMarker(), styles.brandContainer)} data-expanded>
						<span {...stylex.props(styles.brandMark, styles.brandMarkFade)}>
							<Wallet size={16} />
						</span>
						<Tooltip disabled={!collapsed}>
							<TooltipTrigger
								render={
									<Button
										variant="ghost"
										size="iconSm"
										sx={[styles.collapseButton, styles.expandButton]}
										aria-label="Expand sidebar"
										type="button"
										onClick={toggleSidebar}
									>
										<span {...stylex.props(styles.icon)}>
											<PanelRightClose size={16} />
										</span>
									</Button>
								}
							/>
							<TooltipContent side="right" sideOffset={16}>
								Expand sidebar
							</TooltipContent>
						</Tooltip>
					</div>
					<Button
						variant="ghost"
						size="iconSm"
						sx={styles.collapseButton}
						aria-label="Toggle sidebar"
						type="button"
						onClick={toggleSidebar}
						data-collapsed
					>
						<span {...stylex.props(styles.icon)}>
							<PanelLeftClose size={16} />
						</span>
					</Button>
				</div>

				<div {...stylex.props(styles.section, collapsed && styles.sectionCollapsed)}>
					<div {...stylex.props(styles.primarySection)}>
						<Tooltip disabled={!collapsed}>
							<SearchPopover
								open={searchOpen}
								onOpenChange={setSearchOpen}
								trigger={
									<TooltipTrigger
										render={
											<Button
												variant="ghost"
												size="sm"
												sx={styles.search}
												data-sidebar-search
												type="button"
												aria-label="Search"
												render={
													<motion.button layoutId="search-surface" style={{ borderRadius: 16 }} />
												}
											>
												<motion.span
													{...stylex.props(styles.icon)}
													data-sidebar-icon
													layoutId="search-icon"
													layout="position"
												>
													<Search size={16} />
												</motion.span>
												<motion.span
													{...stylex.props(styles.searchLabel)}
													layoutId="search-label"
													layout="position"
												>
													Search....
												</motion.span>
												<motion.span
													initial={false}
													animate={
														searchOpen
															? { opacity: 0, filter: "blur(4px)" }
															: { opacity: 1, filter: "blur(0px)" }
													}
													layout="position"
												>
													<kbd {...stylex.props(styles.kbd)} aria-hidden="true">
														{isMacOS ? (
															<>
																<Command size={12} />K
															</>
														) : (
															"Ctrl+K"
														)}
													</kbd>
												</motion.span>
											</Button>
										}
									/>
								}
							/>
							<TooltipContent side="right" sideOffset={12}>
								Search
							</TooltipContent>
						</Tooltip>

						<nav {...stylex.props(styles.nav)} aria-label="Primary navigation">
							<Tooltip disabled={!collapsed}>
								<TooltipTrigger
									render={
										<Link
											data-sidebar-item
											activeProps={stylex.props(styles.item, styles.itemActive)}
											{...stylex.props(styles.item)}
											aria-label={`Inbox, ${unreadCount} unread`}
											to="/inbox"
										>
											<span {...stylex.props(styles.icon, styles.iconWithDot)} data-sidebar-icon>
												<Bell size={16} />
												<span {...stylex.props(styles.unreadDot)} data-sidebar-unread-dot />
											</span>
											<span data-sidebar-content>Inbox</span>
											<span {...stylex.props(styles.count)} data-sidebar-content>
												{unreadCount}
											</span>
										</Link>
									}
								/>
								<TooltipContent side="right" sideOffset={12}>
									Inbox
								</TooltipContent>
							</Tooltip>
							<Tooltip disabled={!collapsed}>
								<TooltipTrigger
									render={
										<Link
											data-sidebar-item
											activeProps={stylex.props(styles.item, styles.itemActive)}
											{...stylex.props(styles.item)}
											aria-label="Overview"
											to="/dashboard"
										>
											<span {...stylex.props(styles.icon)} data-sidebar-icon>
												<LayoutGrid size={16} />
											</span>
											<span data-sidebar-content>Overview</span>
										</Link>
									}
								/>
								<TooltipContent side="right" sideOffset={12}>
									Overview
								</TooltipContent>
							</Tooltip>
							<Tooltip disabled={!collapsed}>
								<TooltipTrigger
									render={
										<Link
											data-sidebar-item
											activeProps={stylex.props(styles.item, styles.itemActive)}
											{...stylex.props(styles.item)}
											aria-label="Expenses"
											search={{ page: 1 }}
											to="/expenses"
										>
											<span {...stylex.props(styles.icon)} data-sidebar-icon>
												<Receipt size={16} />
											</span>
											<span data-sidebar-content>Expenses</span>
											<span {...stylex.props(styles.count)} data-sidebar-content>
												24
											</span>
										</Link>
									}
								/>
								<TooltipContent side="right" sideOffset={12}>
									Expenses
								</TooltipContent>
							</Tooltip>
							<Tooltip disabled={!collapsed}>
								<TooltipTrigger
									render={
										<Link
											data-sidebar-item
											activeProps={stylex.props(styles.item, styles.itemActive)}
											{...stylex.props(styles.item)}
											aria-label="Recurring"
											to="/recurring"
										>
											<span {...stylex.props(styles.icon)} data-sidebar-icon>
												<Repeat size={16} />
											</span>
											<span data-sidebar-content>Recurring</span>
										</Link>
									}
								/>
								<TooltipContent side="right" sideOffset={12}>
									Recurring
								</TooltipContent>
							</Tooltip>
							<Tooltip disabled={!collapsed}>
								<TooltipTrigger
									render={
										<Link
											data-sidebar-item
											activeProps={stylex.props(styles.item, styles.itemActive)}
											{...stylex.props(styles.item)}
											aria-label="Reports"
											to="/reports"
										>
											<span {...stylex.props(styles.icon)} data-sidebar-icon>
												<ChartNoAxesColumnIncreasing size={16} />
											</span>
											<span data-sidebar-content>Reports</span>
										</Link>
									}
								/>
								<TooltipContent side="right" sideOffset={12}>
									Reports
								</TooltipContent>
							</Tooltip>
							<Tooltip disabled={!collapsed}>
								<TooltipTrigger
									render={
										<Link
											data-sidebar-item
											activeProps={stylex.props(styles.item, styles.itemActive)}
											{...stylex.props(styles.item)}
											aria-label="Budgets"
											to="/budgets"
										>
											<span {...stylex.props(styles.icon)} data-sidebar-icon>
												<Gauge size={16} />
											</span>
											<span data-sidebar-content>Budgets</span>
										</Link>
									}
								/>
								<TooltipContent side="right" sideOffset={12}>
									Budgets
								</TooltipContent>
							</Tooltip>
						</nav>
					</div>

					<div {...stylex.props(styles.categorySection)} data-sidebar-category-section>
						<div {...stylex.props(styles.navLabel)} data-sidebar-category-label>
							<span data-sidebar-content>Categories</span>
							<Tooltip disabled={!collapsed}>
								<NewCategoryPopover
									open={newCategoryOpen}
									onOpenChange={setNewCategoryOpen}
									trigger={
										<TooltipTrigger
											render={
												<button
													{...stylex.props(styles.navLabelAdd)}
													type="button"
													aria-label="New category"
												>
													<Plus size={16} />
												</button>
											}
										/>
									}
								/>
								<TooltipContent side="right" sideOffset={16}>
									New category
								</TooltipContent>
							</Tooltip>
						</div>
						<div {...stylex.props(styles.categories)}>
							{categories.map((category) => (
								<Tooltip key={category.label} disabled={!collapsed}>
									<TooltipTrigger
										render={
											<span {...stylex.props(styles.item)} data-sidebar-item>
												<span {...stylex.props(styles.dot)}>
													<span {...stylex.props(styles.dotMarker, category.dot)} />
												</span>
												<span data-sidebar-content>{category.label}</span>
												<span {...stylex.props(styles.count)} data-sidebar-content>
													{category.count}
												</span>
											</span>
										}
									/>
									<TooltipContent side="right" sideOffset={12}>
										{category.label}
									</TooltipContent>
								</Tooltip>
							))}
						</div>
					</div>
				</div>
			</TooltipProvider>

			<div {...stylex.props(styles.container)} ref={footerRef}>
				<DropdownMenu open={profileMenuOpen} onOpenChange={setProfileMenuOpen}>
					<DropdownMenuTrigger sx={styles.user} data-sidebar-user aria-label="Open profile menu">
						<span {...stylex.props(styles.avatar)}>CM</span>
						<span {...stylex.props(styles.userText)} data-sidebar-content>
							<strong {...stylex.props(styles.userStrong)}>Chibuike Maduabuchi</strong>
						</span>
						<span {...stylex.props(styles.userMore)} data-sidebar-content aria-hidden="true">
							<MoreHorizontal size={16} />
						</span>
					</DropdownMenuTrigger>
					<DropdownMenuContent
						anchor={footerRef}
						side="top"
						align="center"
						sideOffset={6}
						sx={styles.profileMenu}
					>
						<DropdownMenuGroup>
							<DropdownMenuLabel sx={styles.userMenuIdentity}>
								<strong {...stylex.props(styles.userMenuName)}>Chibuike Maduabuchi</strong>
								<span {...stylex.props(styles.userMenuEmail)}>chibuikemaduabuchi2023@gmail.com</span>
							</DropdownMenuLabel>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuItem>
								<span {...stylex.props(styles.icon)}>
									<UserRound size={16} />
								</span>
								Profile
							</DropdownMenuItem>
							<DropdownMenuItem>
								<span {...stylex.props(styles.icon)}>
									<Settings size={16} />
								</span>
								Settings
							</DropdownMenuItem>
							<DropdownMenuItem>
								<span {...stylex.props(styles.icon)}>
									<CircleHelp size={16} />
								</span>
								Help
							</DropdownMenuItem>
						</DropdownMenuGroup>
						<DropdownMenuSeparator />
						<DropdownMenuGroup>
							<DropdownMenuItem variant="destructive">
								<span {...stylex.props(styles.icon)}>
									<LogOut size={16} />
								</span>
								Sign out
							</DropdownMenuItem>
						</DropdownMenuGroup>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</aside>
	);
}
